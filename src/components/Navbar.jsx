import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="brand" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
                <img src="/lms-logo.svg" alt="LMS Logo" style={{ width: 28, height: 28 }} />
                <span>LMS — Learner Management System</span>
            </Link>

            {user && (
                <>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/schools">Schools</Link>
                    <Link to="/resources">Resources</Link>
                    {(user?.role === "SUPER_ADMIN" || user?.role === "CIRCUIT_MANAGER") && (
                        <Link to="/analytics">Analytics</Link>
                    )}
                </>
            )}

            <div className="nav-right">
                {user ? (
                    <>
                        <span>{user.username} ({user.role})</span>
                        <button className="secondary" onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn-link">Login</Link>
                        <Link to="/register" className="btn-primary-link">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}