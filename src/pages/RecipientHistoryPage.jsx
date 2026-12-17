import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getCollectedItemsOfRecipient, deleteCollectedItem } from "../services/collectedItemService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

export default function RecipientHistoryPage() {
  const { registrationNumber } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await getCollectedItemsOfRecipient(registrationNumber);
      setItems(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  // reload whenever we land on a different recipient
  useEffect(() => {
    loadItems();
  }, [registrationNumber]);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this item from the recipient's history?")) return;
    try {
      const res = await deleteCollectedItem(id);
      setMessage({ text: readMessage(res), ok: true });
      // fetch again so the table matches what's on the server
      loadItems();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  return (
    <section>
      <Link to="/recipients">&larr; Back to recipients</Link>
      <h2>What {registrationNumber} has collected</h2>
      <Message message={message} />

      {loading && <p>Loading their history...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && items.length === 0 && (
        <p className="empty">This recipient hasn't collected anything yet.</p>
      )}
      {!loading && !error && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Collected on</th><th>Item</th><th>Condition</th><th>Portions</th><th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.collectedDate}</td>
                <td>{item.itemName}</td>
                <td>{item.condition}</td>
                <td>{item.portions}</td>
                <td>
                  <button className="btn-small btn-danger" onClick={() => handleDelete(item.id)}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
