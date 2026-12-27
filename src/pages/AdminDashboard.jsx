import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
    const { user } = useAuth();
    return (
        <div className="page">
            <div className="card">
                <h2>Admin Dashboard</h2>
                <p className="muted">Welcome {user?.username} ({user?.role})</p>
                <ul>
                    <li>Manage schools on the Schools page</li>
                    <li>Create teachers and other admins via user management</li>
                    <li>Upload learning resources</li>
                    <li>View analytics</li>
                </ul>
            </div>
        </div>
    );
}