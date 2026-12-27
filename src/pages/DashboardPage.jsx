import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./AdminDashboard";
import TeacherDashboard from "./TeacherDashboard";
import LearnerDashboard from "./LearnerDashboard";

export default function DashboardPage() {
    const { user } = useAuth();

    if (user) {
        if (["SUPER_ADMIN", "CIRCUIT_MANAGER", "SCHOOL_ADMIN"].includes(user.role)) {
            return <AdminDashboard />;
        }
        if (user.role === "TEACHER") {
            return <TeacherDashboard />;
        }
        return <LearnerDashboard />;
    }

    // Public landing view when not logged in
    return (
        <div className="page">
            <div className="card" style={{ textAlign: "center", padding: "2.5rem 1.5rem" }}>
                <img src="/lms-logo.svg" alt="LMS Logo" style={{ width: 64, height: 64, marginBottom: "0.5rem" }} />
                <h1 style={{ margin: "0 0 0.5rem" }}>Welcome to LMS</h1>
                <p className="muted" style={{ maxWidth: 600, margin: "0 auto 1.5rem" }}>
                    Your central digital platform for learning resources, school information, announcements, and teacher support across the Amajuba Circuit.
                </p>
                <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                    <Link to="/login" className="btn-primary-link" style={{ padding: "0.6rem 1.4rem", fontSize: "1rem" }}>
                        Login
                    </Link>
                    <Link to="/register" className="btn-link" style={{ color: "var(--text)", borderColor: "var(--border)", padding: "0.6rem 1.4rem", fontSize: "1rem" }}>
                        Learner Registration
                    </Link>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
                <div className="card">
                    <h3>📚 Learning Resources</h3>
                    <p className="muted">Find and download past papers, study guides, and approved materials by grade, subject, and year.</p>
                </div>
                <div className="card">
                    <h3>🏫 School Information</h3>
                    <p className="muted">Stay up to date with public school profiles, term dates, and announcements.</p>
                </div>
                <div className="card">
                    <h3>👩‍🏫 Teacher Support</h3>
                    <p className="muted">Access digital literacy, ICT guides, and curriculum-support resources.</p>
                </div>
            </div>
        </div>
    );
}