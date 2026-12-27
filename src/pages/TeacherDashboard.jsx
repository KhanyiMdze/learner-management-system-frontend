import { useAuth } from "../context/AuthContext";

export default function TeacherDashboard() {
    const { user } = useAuth();
    return (
        <div className="page">
            <div className="card">
                <h2>Teacher Dashboard</h2>
                <p className="muted">Welcome {user?.username}</p>
                <ul>
                    <li>Browse and download learning resources</li>
                    <li>Upload subject resources (if permitted)</li>
                </ul>
            </div>
        </div>
    );
}