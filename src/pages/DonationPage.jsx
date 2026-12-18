import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllDonations, getDonationsByStatus, changeDonationStatus, deleteDonation, getDonationsBetween,
} from "../services/donationService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

// COLLECTED and EXPIRED are final, so they get no buttons
const NEXT_STATUSES = {
  POSTED: ["MATCHED", "EXPIRED"],
  MATCHED: ["COLLECTED", "EXPIRED"],
  COLLECTED: [],
  EXPIRED: [],
};

// what people see instead of the raw status codes
const STATUS_LABELS = {
  POSTED: "Waiting for a match",
  MATCHED: "Matched",
  COLLECTED: "Collected",
  EXPIRED: "Expired",
};

const ACTION_LABELS = {
  MATCHED: "Mark as matched",
  COLLECTED: "Mark as collected",
  EXPIRED: "Mark as expired",
};

export default function DonationPage() {
  const [donations, setDonations] = useState([]);
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);
  const [from, setFrom] = useState(""); // bonus B2
  const [to, setTo] = useState("");

  const loadDonations = async () => {
    setLoading(true);
    try {
      const res = status === "All" ? await getAllDonations() : await getDonationsByStatus(status);
      setDonations(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonations();
  }, [status]);

  const handleStatus = async (id, newStatus) => {
    try {
      const res = await changeDonationStatus(id, newStatus);
      setMessage({ text: readMessage(res), ok: true });
      loadDonations();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this donation? This can't be undone.")) return;
    try {
      const res = await deleteDonation(id);
      setMessage({ text: readMessage(res), ok: true });
      loadDonations();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  // Bonus B2: donations between two dates
  const handleBetween = async () => {
    if (!from || !to) {
      setMessage({ text: "Pick both a start and an end date first.", ok: false });
      return;
    }
    setLoading(true);
    try {
      const res = await getDonationsBetween(from, to);
      setDonations(res.data);
      setError("");
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    } finally {
      setLoading(false);
    }
  };

  const clearPeriod = () => {
    setFrom("");
    setTo("");
    loadDonations();
  };

  return (
    <section>
      <div className="title-row">
        <h2>Donations</h2>
        <Link to="/donations/new" className="btn">+ Share some food</Link>
      </div>
      <p className="muted">Every food donation in one place. Update it as it gets matched and collected.</p>
      <Message message={message} />

      <div className="toolbar">
        <label className="inline">
          Show
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All donations</option>
            {Object.keys(STATUS_LABELS).map((s) => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
        </label>
        <span className="divider" />
        <label className="inline">From <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="inline">To <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
        <button onClick={handleBetween}>Filter by date</button>
        {(from || to) && <button className="btn-light" onClick={clearPeriod}>Clear dates</button>}
      </div>

      {loading && <p className="muted">Loading donations...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && donations.length === 0 && (
        <p className="empty">
          Nothing here yet. <Link to="/donations/new">Post the first donation</Link>.
        </p>
      )}
      {!loading && !error && donations.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Date</th><th>Donor</th><th>Going to</th><th>Food</th>
              <th>Portions</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {donations.map((d) => (
              <tr key={d.id}>
                <td><Link to={`/donations/${d.id}`}>{d.donationDate}</Link></td>
                <td>{d.donor ? d.donor.businessName : "-"}</td>
                <td>{d.recipient ? d.recipient.organisationName : <span className="muted">Not matched yet</span>}</td>
                <td>{d.foodDescription}</td>
                <td>{d.estimatedPortions}</td>
                <td><span className={`badge status-${d.status}`}>{STATUS_LABELS[d.status] || d.status}</span></td>
                <td className="row-actions">
                  {NEXT_STATUSES[d.status].map((s) => (
                    <button key={s} className={`btn-small status-${s}`} onClick={() => handleStatus(d.id, s)}>
                      {ACTION_LABELS[s]}
                    </button>
                  ))}
                  <button className="btn-small btn-danger" onClick={() => handleDelete(d.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}