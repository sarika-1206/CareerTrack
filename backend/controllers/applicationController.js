const mongoose = require("mongoose");
const Application = require("../models/Application");

const validStatuses = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
];

// Validate job link
const isValidUrl = (url) => {
    try {
        const parsedUrl = new URL(url);
        return ["http:", "https:"].includes(parsedUrl.protocol);
    } catch {
        return false;
    }
};

// Validate date
const isValidDate = (date) => {
    return !isNaN(Date.parse(date));
};

// Add a new application
const addApplication = async (req, res) => {
    try {
        const {
            company,
            role,
            appliedDate,
            interviewDate,
            jobLink,
            status
        } = req.body;

        if (
            typeof company !== "string" ||
            !company.trim() ||
            typeof role !== "string" ||
            !role.trim() ||
            !appliedDate
        ) {
            return res.status(400).json({
                message: "Company, role and applied date are required"
            });
        }

        if (!isValidDate(appliedDate)) {
            return res.status(400).json({
                message: "Please enter a valid applied date"
            });
        }

        if (
            interviewDate &&
            (
                !isValidDate(interviewDate) ||
                new Date(interviewDate) < new Date(appliedDate)
            )
        ) {
            return res.status(400).json({
                message: "Please enter a valid interview date after the applied date"
            });
        }

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        if (jobLink && !isValidUrl(jobLink)) {
            return res.status(400).json({
                message: "Please enter a valid job link"
            });
        }

        const application = await Application.create({
            user: req.user,
            company: company.trim(),
            role: role.trim(),
            appliedDate,
            interviewDate: interviewDate || null,
            jobLink: jobLink || "",
            status: status || "Applied"
        });

        res.status(201).json({
            message: "Application added successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add application"
        });
    }
};

// Get all applications of logged-in user
const getApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            user: req.user
        }).sort({ createdAt: -1 });

        res.status(200).json(applications);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
};

// Update an application
const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const allowedFields = [
            "company",
            "role",
            "appliedDate",
            "interviewDate",
            "jobLink",
            "status"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        if (
            updates.company !== undefined &&
            (typeof updates.company !== "string" || !updates.company.trim())
        ) {
            return res.status(400).json({
                message: "Company name cannot be empty"
            });
        }

        if (
            updates.role !== undefined &&
            (typeof updates.role !== "string" || !updates.role.trim())
        ) {
            return res.status(400).json({
                message: "Job role cannot be empty"
            });
        }

        if (
            updates.appliedDate !== undefined &&
            !isValidDate(updates.appliedDate)
        ) {
            return res.status(400).json({
                message: "Please enter a valid applied date"
            });
        }

        if (
            updates.interviewDate &&
            !isValidDate(updates.interviewDate)
        ) {
            return res.status(400).json({
                message: "Please enter a valid interview date"
            });
        }

        if (
            updates.interviewDate &&
            updates.appliedDate &&
            new Date(updates.interviewDate) < new Date(updates.appliedDate)
        ) {
            return res.status(400).json({
                message: "Interview date cannot be before the applied date"
            });
        }

        if (
            updates.status !== undefined &&
            !validStatuses.includes(updates.status)
        ) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        if (
            updates.jobLink !== undefined &&
            updates.jobLink !== "" &&
            !isValidUrl(updates.jobLink)
        ) {
            return res.status(400).json({
                message: "Please enter a valid job link"
            });
        }

        if (updates.company !== undefined) {
            updates.company = updates.company.trim();
        }

        if (updates.role !== undefined) {
            updates.role = updates.role.trim();
        }

        if (updates.interviewDate === "") {
            updates.interviewDate = null;
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: id,
                user: req.user
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update application"
        });
    }
};

// Delete an application
const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            user: req.user
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete application"
        });
    }
};

module.exports = {
    addApplication,
    getApplications,
    updateApplication,
    deleteApplication
};