import { useState } from "react";
import API from "../services/api";

function ApplicationForm({ onApplicationAdded }) {
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [appliedDate, setAppliedDate] = useState("");
    const [interviewDate, setInterviewDate] = useState("");
    const [jobLink, setJobLink] = useState("");
    const [status, setStatus] = useState("Applied");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!company.trim() || !role.trim() || !appliedDate) {
            setError("Please fill in all required fields.");
            return;
        }

        if (jobLink.trim()) {
            try {
                const url = new URL(jobLink);

                if (!["http:", "https:"].includes(url.protocol)) {
                    setError("Job link must start with http:// or https://");
                    return;
                }
            } catch {
                setError("Please enter a valid job link.");
                return;
            }
        }

        if (interviewDate && interviewDate < appliedDate) {
            setError("Interview date cannot be before the applied date.");
            return;
        }

        setLoading(true);

        try {
            await API.post("/applications", {
                company: company.trim(),
                role: role.trim(),
                appliedDate,
                interviewDate: interviewDate || null,
                jobLink: jobLink.trim(),
                status
            });

            setCompany("");
            setRole("");
            setAppliedDate("");
            setInterviewDate("");
            setJobLink("");
            setStatus("Applied");

            setSuccess("Application added successfully!");

            onApplicationAdded();

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add application."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="form-section">

            <h2>Add New Application</h2>

            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}

            <form onSubmit={handleSubmit}>

                <label>Company Name</label>
                <input
                    type="text"
                    placeholder="e.g. Google"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                />

                <label>Job Role</label>
                <input
                    type="text"
                    placeholder="e.g. Software Developer Intern"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                />

                <label>Applied Date</label>
                <input
                    type="date"
                    value={appliedDate}
                    onChange={(e) => setAppliedDate(e.target.value)}
                    required
                />

                <label>Interview Date (Optional)</label>
                <input
                    type="date"
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                />

                <label>Job Link</label>
                <input
                    type="url"
                    placeholder="https://example.com/job"
                    value={jobLink}
                    onChange={(e) => setJobLink(e.target.value)}
                />

                <label>Application Status</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="Applied">Applied</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                </select>

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Application"}
                </button>

            </form>

        </section>
    );
}

export default ApplicationForm;