import { useEffect,useState } from "react";
import {
    getAllCollectionPoints,getFreeCollectionPoints,
    createCollectionPoint, updateCollectionPoint, deleteCollectionPoint,

} from "../services/collectionPointService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";
const emptyForm = {pointNumber: "", name:""};

export default function CollectionPointPage(){
    const [points, setPoints] = useState([]);
    const[onlyFree, setOnlyFree] = useState(false);
    const[loading, setLoading]= useState(true);
    const[error, setError] = useState("");
    const[form, setForm] = useState(emptyForm);
    const[editingId,setEditingId] = useState(null);
    const[message, setMessage] = useState(null);

    const loadPoints = async () => {
        setLoading(true);
        try {
            const res = onlyFree ? await getFreeCollectionPoints() : await getAllCollectionPoints();
            setPoints(res.data);
            setError("");
        }
        catch (err) {
            setError(readError(err));

        }
        finally {
            setLoading(false)
        }
    };
    //reload each time we switch between all and free
    useEffect(() => {
        loadPoints();
    }, [onlyFree]);
    const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();

        //an input always gives text
        const data = {pointNumber: Number(form.pointNumber), name: form.name};
        try{
            const res = editingId ?  await updateCollectionPoint(editingId,data):await createCollectionPoint(data);
            setMessage({text:readMessage(res),ok:true});
            cancelEdit();
            loadPoints();

        }
        catch (err) {
            setMessage({text: readError(err), ok:false});

        }
    };

    const startEdit = (p) => {
        setEditingId(p.id);
        setForm({pointNumber: p.pointNumber, name: p.name});
    };
    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
    };
    const handleDelete = async (id) => {
        if(!window.confirm("Delete this collection point?")) return;
        try{
            const res= await deleteCollectionPoint(id);
            setMessage({text: readMessage(res), ok: true});
            loadPoints();
        }
        catch (err) {
            setMessage({text: readError(err), ok: false});
        }
    };

    return (
        <section>
            <h2>Collection points</h2>
            <Message message={message}/>

            <form  className="card form" onSubmit={handleSubmit}>
                <h3>{editingId ? "Edit collection point":"Add a collection point"}</h3>
                <div className="grid">
                    <label >
                        Point number
                        <input type="number" name="pointNumber" value={form.pointNumber} onChange={handleChange} required />

                    </label>
                    <label >
                        Name 
                        <input name="name" value={form.name} onChange={handleChange} required />

                    </label>

                </div>
                <div className="actions">
                    <button type="submit" >{editingId ? "Update": "Save"}</button>
                    {editingId && <button type="button" className="btn-light" onClick={cancelEdit}>Cancel</button>}

                </div>
            </form>
            <div className="toolbar">
                <button className={onlyFree ? "btn-light":""} onClick={()=> setOnlyFree(false)}>All collection points</button>
                <button className={onlyFree ? "": "btn-light"} onClick={()=>setOnlyFree(true)}>Free collection points</button>
            </div>
            {loading && <p>Loading...</p>}
            {error && <p className="message error"> {error}</p>}
            {!loading && !error && points.length === 0 && <p className="empty">No collection point found</p>}
            {!loading && !error && points.length > 0 && (
                <table>
                    <thead>
                        <tr><th>Point number</th><th>Name</th><th>Actions</th></tr>
                        
                
                    </thead>
                    <tbody>
                        {points.map((p)=>(
                            <tr key={p.id}>
                                <td>{p.pointNumber}</td>
                                <td>{p.name}</td>
                                <td className="row-actions">
                                    <button className="btn-small" onClick={() => startEdit(p)}>Edit</button>
                                    <button className="btn-small btn-danger " onClick={() => handleDelete(p.id)}>Delete</button>
                                </td>
                            </tr>
                            ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}