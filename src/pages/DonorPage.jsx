import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllDonors, createDonor, updateDonor, deleteDonor } from "../services/donorService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

const emptyForm = { businessName: "", contactName: "", phone: "" };

export default function DonorPage() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null);

  const loadDonors = async () => {
    setLoading(true);
    try {
      const res = await getAllDonors();
      setDonors(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonors();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = editingId ? await updateDonor(editingId, form) : await createDonor(form);
      setMessage({ text: readMessage(res), ok: true });
      cancelEdit();
      loadDonors();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  const startEdit = (d) => {
    setEditingId(d.id);
    setForm({ businessName: d.businessName, contactName: d.contactName, phone: d.phone });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this donor?")) return;
    try {
      const res = await deleteDonor(id);
      setMessage({ text: readMessage(res), ok: true });
      loadDonors();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  return (
    <section>
      <h2>Donors</h2>
      <Message message={message} />

      <form className="card form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit donor" : "Add a donor"}</h3>
        <div className="grid">
          <label>
            Business name
            <input name="businessName" value={form.businessName} onChange={handleChange} required />
          </label>
          <label>
            Contact name
            <input name="contactName" value={form.contactName} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} required />
          </label>
        </div>
        <div className="actions">
          <button type="submit">{editingId ? "Update" : "Save"}</button>
          {editingId && <button type="button" className="btn-light" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && donors.length === 0 && <p className="empty">No donor found</p>}
      {!loading && !error && donors.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Business name</th><th>Contact name</th><th>Phone</th>
              <th>Collection point</th><th>Food types</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((d) => (
              <tr key={d.id}>
                <td><Link to={`/donors/${d.id}`}>{d.businessName}</Link></td>
                <td>{d.contactName}</td>
                <td>{d.phone}</td>
                {/* a donor might not have a collection point yet */}
                <td>{d.collectionPoint ? d.collectionPoint.pointNumber : "-"}</td>
                <td>{(d.foodTypes || []).map((f) => f.name).join(", ") || "-"}</td>
                <td className="row-actions">
                  <button className="btn-small" onClick={() => startEdit(d)}>Edit</button>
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