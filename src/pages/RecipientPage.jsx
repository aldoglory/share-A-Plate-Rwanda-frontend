import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllRecipients, createRecipient, updateRecipient, deleteRecipient,
  searchRecipientsByOrganisationName,
} from "../services/recipientService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

const emptyForm = { organisationName: "", contactName: "", registrationNumber: "", phone: "", district: "" };

// The five inputs, so the form and the table header are written once
const FIELDS = [
  { name: "organisationName", label: "Organisation name" },
  { name: "contactName", label: "Contact name" },
  { name: "registrationNumber", label: "Registration number" },
  { name: "phone", label: "Phone" },
  { name: "district", label: "District" },
];

export default function RecipientPage() {
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState(null);
  const [searchText, setSearchText] = useState("");

  const loadRecipients = async () => {
    setLoading(true);
    try {
      const res = await getAllRecipients();
      setRecipients(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipients();
  }, []);


  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = editingId ? await updateRecipient(editingId, form) : await createRecipient(form);
      setMessage({ text: readMessage(res), ok: true });
      cancelEdit();
      loadRecipients();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  const startEdit = (r) => {
    setEditingId(r.id);
    setForm({
      organisationName: r.organisationName, contactName: r.contactName,
      registrationNumber: r.registrationNumber, phone: r.phone, district: r.district,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this recipient?")) return;
    try {
      const res = await deleteRecipient(id);
      setMessage({ text: readMessage(res), ok: true });
      loadRecipients();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  // R6: search on the backend
  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await searchRecipientsByOrganisationName(searchText);
      setRecipients(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  // R6: empty the input and load everything again
  const showAll = () => {
    setSearchText("");
    loadRecipients();
  };

  return (
    <section>
      <h2>Recipients</h2>
      <Message message={message} />

      <form className="card form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit recipient" : "Add a recipient"}</h3>
        <div className="grid">
          {FIELDS.map((f) => (
            <label key={f.name}>
              {f.label}
              <input name={f.name} value={form[f.name]} onChange={handleChange} required />
            </label>
          ))}
        </div>
        <div className="actions">
          <button type="submit">{editingId ? "Update" : "Save"}</button>
          {editingId && <button type="button" className="btn-light" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      <div className="toolbar">
        <input
          placeholder="Search by organisationName"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button className="btn-light" onClick={showAll}>Show all</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && recipients.length === 0 && <p className="empty">No recipient found</p>}
      {!loading && !error && recipients.length > 0 && (
        <table>
          <thead>
            <tr>
              {FIELDS.map((f) => <th key={f.name}>{f.label}</th>)}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recipients.map((r) => (
              <tr key={r.id}>
                <td>{r.organisationName}</td>
                <td>{r.contactName}</td>
                <td>{r.registrationNumber}</td>
                <td>{r.phone}</td>
                <td>{r.district}</td>
                <td className="row-actions">
                  <Link className="btn-small btn-link" to={"/recipients/" + r.registrationNumber + "/collected-items"}>History</Link>
                  <button className="btn-small" onClick={() => startEdit(r)}>Edit</button>
                  <button className="btn-small btn-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}