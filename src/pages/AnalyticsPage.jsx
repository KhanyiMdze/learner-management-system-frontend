import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function AnalyticsPage() {
    const [perSchool, setPerSchool] = useState([]);
    const [popular, setPopular] = useState([]);

    const load = async () => {
        const a = await axiosClient.get("/api/analytics/downloads-per-school");
        const b = await axiosClient.get("/api/analytics/popular-resources");
        setPerSchool(a.data);
        setPopular(b.data);
    };

    useEffect(() => {
        load();
    }, []);

    const exportCsv = async () => {
        const response = await axiosClient.get("/api/analytics/export/csv", { responseType: "blob" });
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const a = document.createElement("a");
        a.href = url;
        a.download = "lms-analytics.csv";
        a.click();
    };

    return (
        <div className="page">
            <h2>Analytics</h2>

            <div className="card">
                <button onClick={exportCsv}>Export CSV</button>
            </div>

            <div className="card">
                <h3>Downloads per school</h3>
                <ul className="list">
                    {perSchool.map((r) => (
                        <li key={r.schoolId}>
                            <span>{r.schoolName}</span>
                            <strong>{r.totalDownloads}</strong>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="card">
                <h3>Popular resources</h3>
                <ul className="list">
                    {popular.map((r) => (
                        <li key={r.resourceId}>
                            <span>{r.title} <span className="muted">({r.subject})</span></span>
                            <strong>{r.downloads}</strong>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}