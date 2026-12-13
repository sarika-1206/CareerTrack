import { useState } from "react";
import API from "../services/api";
import { Pencil, Trash2, Save, X, Search, CalendarDays } from "lucide-react";

function ApplicationList({ applications, onApplicationsChanged }) {
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const startEdit = (app) => {
        setEditingId(app._id);

        setEditData({
            company: app.company,
            role: app.role,
            appliedDate: app.appliedDate.split("T")[0],
            interviewDate: app.interviewDate
                ? app.interviewDate.split("T")[0]
                : "",
            jobLink: app.jobLink || "",
            status: app.status
        });

        setError("");
    };

    const handleUpdate = async (id) => {
        try {
            setError("");

            if (
                editData.interviewDate &&
                editData.interviewDate < editData.appliedDate
            ) {
                setError("Interview date cannot be before the applied date.");
                return;
            }

            await API.put(`/applications/${id}`, {
                ...editData,
                interviewDate: editData.interviewDate || null
            });

            setEditingId(null);
            onApplicationsChanged();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update application."
            );
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this application?")) {
            return;
        }

        try {
            setError("");

            await API.delete(`/applications/${id}`);
            onApplicationsChanged();
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to delete application."
            );
        }
    };

    // Search by company name or job role
    const filteredApplications = applications.filter((app) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            app.company.toLowerCase().includes(searchText) ||
            app.role.toLowerCase().includes(searchText);

        const matchesFilter =
            filter === "All" || app.status === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <section className="applications-section">
            <h2>Recent Applications</h2>

            {error && <p className="error-message">{error}</p>}

            <div className="search-filter">
                <div className="search-box">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search company or job role..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            {applications.length === 0 && (
                <p>No applications yet. Start adding your applications!</p>
            )}

            {applications.length > 0 && filteredApplications.length === 0 && (
                <p>No matching applications found.</p>
            )}

            {filteredApplications.map((app) => (
                <div className="application-card" key={app._id}>
                    {editingId === app._id ? (
                        <div className="edit-form">

                            <input
                                value={editData.company}
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        company: e.target.value
                                    })
                                }
                                placeholder="Company name"
                            />

                            <input
                                value={editData.role}
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        role: e.target.value
                                    })
                                }
                                placeholder="Job role"
                            />

                            <label>Applied Date</label>
                            <input
                                type="date"
                                value={editData.appliedDate}
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        appliedDate: e.target.value
                                    })
                                }
                            />

                            <label>Interview Date</label>
                            <input
                                type="date"
                                value={editData.interviewDate}
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        interviewDate: e.target.value
                                    })
                                }
                            />

                            <input
                                type="url"
                                value={editData.jobLink}
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        jobLink: e.target.value
                                    })
                                }
                                placeholder="Job link"
                            />

                            <select
                                value={editData.status}
                                onChange={(e) =>
                                    setEditData({
                                        ...editData,
                                        status: e.target.value
                                    })
                                }
                            >
                                <option value="Applied">Applied</option>
                                <option value="Shortlisted">Shortlisted</option>
                                <option value="Interview">Interview</option>
                                <option value="Selected">Selected</option>
                                <option value="Rejected">Rejected</option>
                            </select>

                            <button onClick={() => handleUpdate(app._id)}>
                                <Save size={16} /> Save
                            </button>

                            <button onClick={() => setEditingId(null)}>
                                <X size={16} /> Cancel
                            </button>
                        </div>
                    ) : (
                        <>
                            <div>
                                <h3>{app.company}</h3>
                                <p>{app.role}</p>

                                <small>
                                    Applied on:{" "}
                                    {new Date(app.appliedDate).toLocaleDateString()}
                                </small>

                                {app.interviewDate && (
                                    <p className="interview-date">
                                        <CalendarDays size={15} />
                                        Interview:{" "}
                                        {new Date(app.interviewDate).toLocaleDateString()}
                                    </p>
                                )}
                            </div>

                            <div className="application-actions">
                                <span className="status-badge">
                                    {app.status}
                                </span>

                                <button
                                    className="edit-button"
                                    onClick={() => startEdit(app)}
                                    title="Edit application"
                                >
                                    <Pencil size={17} />
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(app._id)}
                                    title="Delete application"
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </section>
    );
}

export default ApplicationList;