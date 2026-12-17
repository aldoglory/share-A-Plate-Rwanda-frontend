import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getDonorById, addFoodTypeToDonor, changeDonorCollectionPoint } from "../services/donorService";
import { getRecipientsOfDonor } from "../services/recipientService";
import { getAllFoodTypes } from "../services/foodTypeService";
import { getFreeCollectionPoints } from "../services/collectionPointService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

export default function DonorDetailPage() {
  const { id } = useParams();

  const [donor, setDonor] = useState(null);
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);

  const [foodTypes, setFoodTypes] = useState([]);
  const [freePoints, setFreePoints] = useState([]);
  const [foodTypeId, setFoodTypeId] = useState("");
  const [pointNumber, setPointNumber] = useState("");

  const loadDonor = async () => {
    try {
      const res = await getDonorById(id);
      setDonor(res.data);
      setError("");
      const recipientsRes = await getRecipientsOfDonor(id);
      setRecipients(recipientsRes.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  // Options for the two dropdowns
  const loadOptions = async () => {
    try {
      const foodTypesRes = await getAllFoodTypes();
      const pointsRes = await getFreeCollectionPoints();
      setFoodTypes(foodTypesRes.data);
      setFreePoints(pointsRes.data);
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  useEffect(() => {
    setLoading(true);
    loadDonor();
    loadOptions();
  }, [id]);

  const handleAddFoodType = async () => {
    if (!foodTypeId) return;
    try {
      const res = await addFoodTypeToDonor(id, foodTypeId);
      setMessage({ text: readMessage(res), ok: true });
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
    loadDonor();
  };

  const handleChangePoint = async () => {
    if (!pointNumber) return;
    try {
      const res = await changeDonorCollectionPoint(id, Number(pointNumber));
      setMessage({ text: readMessage(res), ok: true });
      setPointNumber("");
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
    loadDonor();
    // the old point is free again, so the list has to be refreshed
    loadOptions();
  };

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <section>
        <p className="message error">{error}</p>
        <Link to="/donors">Back to donors</Link>
      </section>
    );
  }

  const point = donor.collectionPoint;
  const donorFoodTypes = (donor.foodTypes || []).map((f) => f.name).join(", ");

  return (
    <section>
      <Link to="/donors">Back to donors</Link>
      <h2>{donor.businessName}</h2>
      <Message message={message} />

      <div className="card">
        <p><b>Contact name:</b> {donor.contactName}</p>
        <p><b>Phone:</b> {donor.phone}</p>
        <p><b>Collection point:</b> {point ? `${point.pointNumber} - ${point.name}` : "-"}</p>
        <p><b>Food types:</b> {donorFoodTypes || "-"}</p>
      </div>

      <div className="card">
        <div className="toolbar">
          <select value={foodTypeId} onChange={(e) => setFoodTypeId(e.target.value)}>
            <option value="">-- Choose a food type --</option>
            {foodTypes.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
          <button onClick={handleAddFoodType}>Add food type</button>
        </div>
        <div className="toolbar">
          <select value={pointNumber} onChange={(e) => setPointNumber(e.target.value)}>
            <option value="">-- Choose a free collection point --</option>
            {freePoints.map((p) => (
              <option key={p.id} value={p.pointNumber}>{p.pointNumber} - {p.name}</option>
            ))}
          </select>
          <button onClick={handleChangePoint}>Change collection point</button>
        </div>
      </div>

      <h3>Recipients of this donor</h3>
      {recipients.length === 0 ? (
        <p className="empty">No recipient yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Organisation name</th><th>Contact name</th><th>Registration number</th>
              <th>Phone</th><th>District</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
