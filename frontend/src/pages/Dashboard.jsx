
import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import {
    Briefcase,
    Clock,
    Users,
    Trophy,
    LogOut,
    User
} from "lucide-react";

import ApplicationForm from "../components/ApplicationForm";
import ApplicationList from "../components/ApplicationList";

function Dashboard() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const fetchApplications = async () => {
        try {
            setError("");
            const response = await API.get("/applications");
            setApplications(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load applications"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const total = applications.length;

    const pending = applications.filter(
        app => app.status === "Applied"
    ).length;

    const interviews = applications.filter(
        app => app.status === "Interview"
    ).length;

    const selected = applications.filter(
        app => app.status === "Selected"
    ).length;

    return (
        <div className="dashboard-container">

            <header className="dashboard-header">
                <div>
                    <h1>CareerTrack</h1>
                    <p>Your personal job application tracker</p>
                </div>

                <div className="header-actions">
                    <button
                        onClick={() => navigate("/profile")}
                        className="profile-button"
                    >
                        <User size={18} />
                        My Profile
                    </button>

                    <button
                        onClick={handleLogout}
                        className="logout-button"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </header>

            <main className="dashboard-content">

                <h2>Dashboard</h2>

                <p className="dashboard-subtitle">
                    Keep track of your career opportunities.
                </p>

                <div className="stats-grid">

                    <div className="stat-card">
                        <Briefcase />
                        <h3>Total Applications</h3>
                        <p>{total}</p>
                    </div>

                    <div className="stat-card">
                        <Clock />
                        <h3>Applied</h3>
                        <p>{pending}</p>
                    </div>

                    <div className="stat-card">
                        <Users />
                        <h3>Interviews</h3>
                        <p>{interviews}</p>
                    </div>

                    <div className="stat-card">
                        <Trophy />
                        <h3>Selected</h3>
                        <p>{selected}</p>
                    </div>

                </div>

                <ApplicationForm
                    onApplicationAdded={fetchApplications}
                />

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {loading ? (
                    <p>Loading applications...</p>
                ) : (
                    <ApplicationList
                        applications={applications}
                        onApplicationsChanged={fetchApplications}
                    />
                )}

            </main>
        </div>
    );
}

export default Dashboard;
