import { useAuth } from "../context/AuthContext";

export default function LearnerDashboard() {
    const { user } = useAuth();
    return (
        <div className="page">
            <div className="card">
                <h2>Learner Dashboard</h2>
                <p className="muted">Welcome {user?.username}</p>
                <ul>
                    <li>Browse and download learning resources</li>
                    <li>Check school announcements</li>
                </ul>
            </div>
        </div>
    );
}