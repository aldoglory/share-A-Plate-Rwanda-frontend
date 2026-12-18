import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { getDonationById, changeDonationStatus, deleteDonation } from "../services/donationService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

// same rules as the list page: once it's collected or expired, it stays that way
const NEXT_STATUSES = {
  POSTED: ["MATCHED", "EXPIRED"],
  MATCHED: ["COLLECTED", "EXPIRED"],
  COLLECTED: [],
  EXPIRED: [],
};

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

export default function DonationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  const loadDonation = async () => {
    try {
      const res = await getDonationById(id);
      setDonation(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadDonation();
  }, [id]);

  const handleStatus = async (newStatus) => {
    try {
      const res = await changeDonationStatus(id, newStatus);
      setMessage({ text: readMessage(res), ok: true });
      loadDonation();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this donation? This can't be undone.")) return;
    try {
      await deleteDonation(id);
      navigate("/donations");
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  if (loading) return <p className="muted">Loading the donation...</p>;

  if (error) {
    return (
      <section>
        <p className="message error">{error}</p>
        <Link to="/donations">&larr; Back to donations</Link>
      </section>
    );
  }

  const { donor, recipient } = donation;

  return (
    <section>
      <Link to="/donations">&larr; Back to donations</Link>
      <div className="title-row">
        <h2>{donation.foodDescription}</h2>
        <span className={`badge status-${donation.status}`}>
          {STATUS_LABELS[donation.status] || donation.status}
        </span>
      </div>
      <Message message={message} />

      <div className="card">
        <p><b>Posted on:</b> {donation.donationDate}</p>
        <p><b>Feeds about:</b> {donation.estimatedPortions} people</p>
        <p>
          <b>From:</b>{" "}
          {donor ? <Link to={`/donors/${donor.id}`}>{donor.businessName}</Link> : "-"}
        </p>
        <p>
          <b>Going to:</b>{" "}
          {recipient ? recipient.organisationName : <span className="muted">Not matched yet</span>}
        </p>

        <div className="actions">
          {NEXT_STATUSES[donation.status]?.map((s) => (
            <button key={s} className={`status-${s}`} onClick={() => handleStatus(s)}>
              {ACTION_LABELS[s]}
            </button>
          ))}
          <button className="btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </section>
  );
}
