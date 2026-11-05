const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const resumeRoutes = require("./routes/resume");
const authRoutes = require("./routes/auth");
const app = express();
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "AI Resume Analyzer API is running"
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });


    