import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";

export default function RegisterLearnerPage() {
    const { registerLearner } = useAuth();
    const navigate = useNavigate();
    const [schools, setSchools] = useState([]);
    const [form, setForm] = useState({ schoolName: "", username: "", password: "" });
    const [error, setError] = useState("");

    useEffect(() => {
        axiosClient.get("/api/schools")
            .then(({ data }) => {
                console.log("Loaded schools:", data);
                setSchools(data);
            })
            .catch((err) => {
                console.error("Failed to load schools:", err);
            });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await registerLearner(form);
            navigate("/learner");
        } catch (err) {
            setError(err?.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="login-wrap">
            <div className="card">
                <h2 style={{ margin: 0 }}>Learner Registration</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>School</label>
                        <select
                            value={form.schoolName}
                            onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                            required
                            style={{ width: "100%" }}
                        >
                            <option value="">Select your school</option>
                            {schools.map((s) => (
                                <option key={s.id} value={s.name}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                    <div style={{ marginTop: "0.75rem" }}>
                        <label>Username</label>
                        <input
                            value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            required
                        />
                    </div>
                    <div style={{ marginTop: "0.75rem" }}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            required
                            minLength={6}
                        />
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit" style={{ marginTop: "1rem", width: "100%" }}>Register</button>
                </form>
                <p className="muted" style={{ textAlign: "center", marginBottom: 0 }}>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}