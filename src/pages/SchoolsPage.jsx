import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

export default function SchoolsPage() {
    const { user } = useAuth();
    const [schools, setSchools] = useState([]);
    const [form, setForm] = useState({ name: "", code: "", circuit: "", contactInfo: "" });

    const load = async () => {
        const { data } = await axiosClient.get("/api/schools");
        setSchools(data);
    };

    useEffect(() => {
        load();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        await axiosClient.post("/api/schools", form);
        setForm({ name: "", code: "", circuit: "", contactInfo: "" });
        load();
    };

    return (
        <div className="page">
            <h2>Schools</h2>

            {user?.role === "SUPER_ADMIN" && (
                <div className="card">
                    <form className="inline-form" onSubmit={handleCreate}>
                        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                        <input placeholder="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required />
                        <input placeholder="Circuit" value={form.circuit} onChange={(e) => setForm({ ...form, circuit: e.target.value })} />
                        <input placeholder="Contact Info" value={form.contactInfo} onChange={(e) => setForm({ ...form, contactInfo: e.target.value })} />
                        <button type="submit">Create School</button>
                    </form>
                </div>
            )}

            <ul className="list">
                {schools.map((s) => (
                    <li key={s.id}>
            <span>
              <strong>{s.name}</strong> <span className="muted">({s.code})</span>
            </span>
                        <span className="muted">{s.circuit}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}