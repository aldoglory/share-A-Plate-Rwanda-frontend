import { useEffect, useState } from "react";
import {getAllFoodTypes, createFoodType,updateFoodType,deleteFoodType} from "../services/foodTypeService";
import { readError, readMessage } from "../api/api";
import Message from "../components/Message";

const emptyForm = {name:""};

export default function FoodTypePage() {
    const [foodTypes, setFoodTypes] = useState([]);
    const [loading, setLoading] = useState("true");
    const [error,setError]= useState("");
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState(null);

    //read

    const loadFoodTypes = async () => {
        setLoading(true);
        try{
         const res = await getAllFoodTypes();
         setFoodTypes(res.data);
         setError("");
        }
        catch(err) {
            setError(readError(err));
        }
        finally {
            setLoading(false);
        }
    };
    //run once when the page opens
    useEffect(() => {
        loadFoodTypes();
    }, []);

    const handleChange = (e) => setForm ({...form, [e.target.name]: e.target.value});

    //create or update

    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            const res = editingId ? await updateFoodType(editingId,form) : await createFoodType(form);
            setMessage ( {text: readMessage(res), ok: true});
            cancelEdit();
            loadFoodTypes();
        }
        catch (err) {
            setMessage({text:readError(err), ok: false});
        }
    };
    const startEdit= (foodType) => {
        setEditingId(foodType.id);
        setForm({ name: foodType.name});
    };
    const cancelEdit = ()=> {
        setEditingId(null);
        setForm(emptyForm);
    };

    // delete
    const handleDelete =async (id) => {
        if (!window.confirm("delete this food type ?")) return;
        try{
            const res = await deleteFoodType(id);
            setMessage({text: readMessage(res), ok: true});
            loadFoodTypes();
        }
        catch(err){
            setMessage({text:readError(err), ok: false});
        }
    };

    return(
        <section>
            <h2>Food Types</h2>
            <Message message={message}/>

            <form className="card form" onSubmit={handleSubmit}>
                <h3>{editingId ? "Editing Food type ": "Add a Food type"}</h3>
                <label>
                    name
                    <input  name="name" value={form.name} onChange={handleChange} required />

                </label>
                <div className="actions">
                    <button type="submit">{editingId? "Update": "Save"}</button>
                    {editingId && <button type="button" className="btn-light" onClick={cancelEdit}>Cancel</button>}

                </div>
            </form>
            {loading && <p>Loading ....</p>}
            {error && <p className="message error">{error}</p>}
            {!loading && !error && (
                <table>
                    <thead>
                        <tr><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {foodTypes.map((ft) =>(
                    <tr key={ft.id}>
                        <td>{ft.name}</td>
                        <td className="row-actions">
                            <button className="btn-small" onClick={()=> startEdit(ft)}>Edit</button>
                           <button className="btn-small btn danger" onClick={()=> handleDelete(ft.id)}>Delete</button>

            

                        </td>
                    </tr>    
                    ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}