
const express = require("express");
const mongoose = require("mongoose");
const app = require("./app");

let connectionPromise = null;

mongoose.connection.on("disconnected", () => {
    connectionPromise = null;
});

const vercelApp = express();

vercelApp.use(async (req, res, next) => {
    try {
        console.log("MONGO_URI configured:", !!process.env.MONGO_URI);

        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI environment variable is missing");
        }

        if (mongoose.connection.readyState !== 1) {
            if (!connectionPromise) {
                connectionPromise = mongoose.connect(
                    process.env.MONGO_URI,
                    { serverSelectionTimeoutMS: 15000 }
                ).catch((error) => {
                    connectionPromise = null;
                    console.error("MONGODB CONNECTION ERROR:", error);
                    throw error;
                });
            }

            await connectionPromise;
        }

        console.log("MongoDB connected successfully!");
        next();

    } catch (error) {
        console.error("DATABASE MIDDLEWARE ERROR:", error.message);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

vercelApp.use(app);

module.exports = vercelApp;
