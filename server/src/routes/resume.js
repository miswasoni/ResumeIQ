
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Upload Resume
router.post(
    "/upload",
    authMiddleware,
    upload.single("resume"),
    (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "Please upload a PDF resume"
                });
            }

            return res.status(201).json({
                message: "Resume uploaded successfully",
                file: {
                    originalName: req.file.originalname,
                    filename: req.file.filename,
                    size: req.file.size,
                    path: req.file.path
                }
            });

        } catch (error) {
            return res.status(500).json({
                message: "Resume upload failed"
            });
        }
    }
);

module.exports = router;
