import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllDonations, getDonationsByStatus, changeDonationStatus, deleteDonation,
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

export default function DonationPage() {
  const [donations, setDonations] = useState([]);
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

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
    if (!window.confirm("Delete this donation?")) return;
    try {
      const res = await deleteDonation(id);
      setMessage({ text: readMessage(res), ok: true });
      loadDonations();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  return (
    <section>
      <div className="title-row">
        <h2>Donations</h2>
        <Link to="/donations/new" className="btn">+ New donation</Link>
      </div>
      <Message message={message} />

      <div className="toolbar">
        <label className="inline">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>POSTED</option>
            <option>MATCHED</option>
            <option>COLLECTED</option>
            <option>EXPIRED</option>
          </select>
        </label>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && donations.length === 0 && <p className="empty">No donation found</p>}
      {!loading && !error && donations.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Donation date</th><th>Recipient</th><th>Donor</th><th>Food description</th>
              <th>Portions</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((d) => (
              <tr key={d.id}>
                <td><Link to={`/donations/${d.id}`}>{d.donationDate}</Link></td>
                <td>{d.recipient ? d.recipient.organisationName : "-"}</td>
                <td>{d.donor ? d.donor.businessName : "-"}</td>
                <td>{d.foodDescription}</td>
                <td>{d.estimatedPortions}</td>
                <td><span className={`badge status-${d.status}`}>{d.status}</span></td>
                <td className="row-actions">
                  {NEXT_STATUSES[d.status].map((s) => (
                    <button key={s} className={`btn-small status-${s}`} onClick={() => handleStatus(d.id, s)}>
                      {s}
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