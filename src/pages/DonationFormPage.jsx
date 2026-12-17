import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { getAllRecipients } from "../services/recipientService";
import { getAllDonors } from "../services/donorService";
import { createDonation } from "../services/donationService";
import { readError } from "../api/api";
import Message from "../components/Message";

const emptyForm = {
  donorId: "",
  recipientId: "",
  donationDate: "",
  foodDescription: "",
  estimatedPortions: "",
};

export default function DonationFormPage() {
  const navigate = useNavigate();
  const [recipients, setRecipients] = useState([]);
  const [donors, setDonors] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState(null);

  // load both dropdowns once when the page opens
  useEffect(() => {
    Promise.all([getAllRecipients(), getAllDonors()])
      .then(([recipientRes, donorRes]) => {
        setRecipients(recipientRes.data);
        setDonors(donorRes.data);
      })
      .catch((err) => setMessage({ text: readError(err), ok: false }));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // no status here: the backend marks new donations as POSTED on its own
    const donation = {
      donationDate: form.donationDate,
      foodDescription: form.foodDescription,
      estimatedPortions: Number(form.estimatedPortions),
      // ids are UUID strings on the backend, so no Number() here
      recipient: { id: form.recipientId },
      donor: { id: form.donorId },
    };

    try {
      await createDonation(donation);
      navigate("/donations");
    } catch (err) {
      // keep the user on the form so they can fix whatever was wrong
      setMessage({ text: readError(err), ok: false });
    }
  };

  return (
    <section>
      <Link to="/donations">&larr; Back to donations</Link>
      <h2>Record a new donation</h2>
      <Message message={message} />

      <form className="card form" onSubmit={handleSubmit}>
        <div className="grid">
          <label>
            Who is giving the food?
            <select name="donorId" value={form.donorId} onChange={handleChange} required>
              <option value="">Pick a donor</option>
              {donors.map((d) => <option key={d.id} value={d.id}>{d.businessName}</option>)}
            </select>
          </label>
          <label>
            Who is receiving it?
            <select name="recipientId" value={form.recipientId} onChange={handleChange} required>
              <option value="">Pick a recipient</option>
              {recipients.map((r) => <option key={r.id} value={r.id}>{r.organisationName}</option>)}
            </select>
          </label>
          <label>
            Date of donation
            <input type="date" name="donationDate" value={form.donationDate} onChange={handleChange} required />
          </label>
          <label>
            Roughly how many portions?
            <input
              type="number"
              min="1"
              name="estimatedPortions"
              value={form.estimatedPortions}
              onChange={handleChange}
              placeholder="e.g. 40"
              required
            />
          </label>
          <label className="wide">
            What food is it?
            <input
              name="foodDescription"
              value={form.foodDescription}
              onChange={handleChange}
              placeholder="e.g. rice and beans, 2 trays of bread"
              required
            />
          </label>
        </div>
        <div className="actions">
          <button type="submit">Save donation</button>
        </div>
      </form>
    </section>
  );
}
