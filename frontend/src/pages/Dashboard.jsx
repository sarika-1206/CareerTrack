
import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import {
    Briefcase,
    Users,
    XCircle,
    Trophy,
    LogOut,
    User,
    CalendarDays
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

    // Dashboard Analytics
    const total = applications.length;

    const interviews = applications.filter(
        app => app.status === "Interview"
    ).length;

    const rejected = applications.filter(
        app => app.status === "Rejected"
    ).length;

    const offers = applications.filter(
        app => app.status === "Selected"
    ).length;

    // Upcoming Interview Calendar
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingInterviews = applications
        .filter(app => {
            if (!app.interviewDate) return false;

            const interviewDate = new Date(app.interviewDate);
            return interviewDate >= today;
        })
        .sort(
            (a, b) =>
                new Date(a.interviewDate) - new Date(b.interviewDate)
        );

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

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

                {/* Dashboard Analytics */}
                <div className="stats-grid">

                    <div className="stat-card">
                        <Briefcase />
                        <h3>Total Applications</h3>
                        <p>{total}</p>
                    </div>

                    <div className="stat-card">
                        <Users />
                        <h3>Interviews</h3>
                        <p>{interviews}</p>
                    </div>

                    <div className="stat-card">
                        <XCircle />
                        <h3>Rejected</h3>
                        <p>{rejected}</p>
                    </div>

                    <div className="stat-card">
                        <Trophy />
                        <h3>Offers</h3>
                        <p>{offers}</p>
                    </div>

                </div>

                {/* Interview Calendar */}
                <section className="interview-calendar">
                    <h2>
                        <CalendarDays size={22} />
                        Upcoming Interviews
                    </h2>

                    {upcomingInterviews.length === 0 ? (
                        <p>No upcoming interviews scheduled.</p>
                    ) : (
                        <div className="interview-list">
                            {upcomingInterviews.map(app => (
                                <div
                                    className="interview-card"
                                    key={app._id}
                                >
                                    <div>
                                        <h3>{app.company}</h3>
                                        <p>{app.role}</p>
                                    </div>

                                    <div className="interview-date">
                                        <CalendarDays size={18} />
                                        <span>
                                            {formatDate(app.interviewDate)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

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
