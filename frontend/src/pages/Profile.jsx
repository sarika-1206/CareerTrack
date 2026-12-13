
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";

function Profile() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <div>
                    <h1>CareerTrack</h1>
                    <p>My Profile</p>
                </div>

                <button
                    className="logout-button"
                    onClick={() => navigate("/dashboard")}
                >
                    <ArrowLeft size={18} /> Back to Dashboard
                </button>
            </header>

            <main className="dashboard-content">
                <div className="application-card">
                    <User size={40} />

                    <h2>My Profile</h2>

                    <p><strong>Name:</strong> {user.name || "Not available"}</p>

                    <p><strong>Email:</strong> {user.email || "Not available"}</p>
                </div>
            </main>
        </div>
    );
}

export default Profile;
