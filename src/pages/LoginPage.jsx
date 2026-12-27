import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState("admin");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const data = await login(username, password);

            if (["SUPER_ADMIN", "CIRCUIT_MANAGER", "SCHOOL_ADMIN"].includes(data.role)) {
                navigate("/admin");
            } else if (data.role === "TEACHER") {
                navigate("/teacher");
            } else {
                navigate("/learner");
            }
        } catch {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="login-wrap">
            <div className="card">
                <h2 style={{ margin: 0 }}>LMS Login</h2>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>Username</label>
                        <input value={username} onChange={(e) => setUsername(e.target.value)} required />
                    </div>
                    <div style={{ marginTop: "0.75rem" }}>
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit" style={{ marginTop: "1rem", width: "100%" }}>Login</button>
                </form>
                <p className="muted" style={{ textAlign: "center", marginBottom: 0 }}>
                    Learner? <Link to="/register">Create an account</Link>
                </p>
            </div>
        </div>
    );
}