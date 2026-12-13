
const express = require("express");
const mongoose = require("mongoose");
const app = require("./app");

let connectionPromise = null;

// Reuse the MongoDB connection across requests
mongoose.connection.on("disconnected", () => {
    connectionPromise = null;
});

const vercelApp = express();

vercelApp.use(async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            if (!connectionPromise) {
                connectionPromise = mongoose.connect(
                    process.env.MONGO_URI
                );
            }

            await connectionPromise;
        }

        next();
    } catch (error) {
        connectionPromise = null;
        next(error);
    }
});

vercelApp.use(app);

module.exports = vercelApp;
