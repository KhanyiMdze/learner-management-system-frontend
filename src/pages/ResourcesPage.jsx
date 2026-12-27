import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { useAuth } from "../context/AuthContext";

export default function ResourcesPage() {
    const { user } = useAuth();
    const [resources, setResources] = useState([]);
    const [filters, setFilters] = useState({ grade: "", subject: "", year: "" });
    const [form, setForm] = useState({
        title: "",
        description: "",
        grade: 10,
        subject: "",
        year: 2026,
        scope: "PUBLIC",
        schoolId: 1,
    });
    const [file, setFile] = useState(null);

    const load = async () => {
        const params = {};
        if (filters.grade) params.grade = filters.grade;
        if (filters.subject) params.subject = filters.subject;
        if (filters.year) params.year = filters.year;
        const { data } = await axiosClient.get("/api/resources", { params });
        setResources(data);
    };

    useEffect(() => {
        load();
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        Object.entries(form).forEach(([k, v]) => formData.append(k, v));
        if (file) formData.append("file", file);

        await axiosClient.post("/api/resources", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        setForm({ title: "", description: "", grade: 10, subject: "", year: 2026, scope: "PUBLIC", schoolId: 1 });
        setFile(null);
        load();
    };

    const handleDownload = async (id) => {
        const response = await axiosClient.get(`/api/resources/${id}/download`, { responseType: "blob" });
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = `resource-${id}.pdf`;
        a.click();
    };

    const canUpload = user && ["SUPER_ADMIN", "CIRCUIT_MANAGER", "SCHOOL_ADMIN", "TEACHER"].includes(user.role);

    return (
        <div className="page">
            <h2>Learning Resources</h2>

            <div className="card">
                <form className="inline-form" onSubmit={(e) => { e.preventDefault(); load(); }}>
                    <input placeholder="Grade" value={filters.grade} onChange={(e) => setFilters({ ...filters, grade: e.target.value })} />
                    <input placeholder="Subject" value={filters.subject} onChange={(e) => setFilters({ ...filters, subject: e.target.value })} />
                    <input placeholder="Year" value={filters.year} onChange={(e) => setFilters({ ...filters, year: e.target.value })} />
                    <button type="submit">Filter</button>
                </form>
            </div>

            {canUpload && (
                <div className="card">
                    <form className="inline-form" onSubmit={handleUpload}>
                        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                        <input placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
                        <input type="number" placeholder="Grade" value={form.grade} onChange={(e) => setForm({ ...form, grade: Number(e.target.value) })} />
                        <input type="number" placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: Number(e.target.value) })} />
                        <select value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value })}>
                            <option value="PUBLIC">PUBLIC</option>
                            <option value="SCHOOL">SCHOOL</option>
                            <option value="CIRCUIT">CIRCUIT</option>
                        </select>
                        <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} required />
                        <button type="submit">Upload</button>
                    </form>
                </div>
            )}

            <ul className="list">
                {resources.map((r) => (
                    <li key={r.id}>
            <span>
              <strong>{r.title}</strong>
              <div className="muted">Grade {r.grade} · {r.subject} · {r.year} · {r.scope}</div>
            </span>
                        <button onClick={() => handleDownload(r.id)}>Download</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}