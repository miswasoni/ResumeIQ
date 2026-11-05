const fs = require("fs");
const { PDFParse } = require("pdf-parse");
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const Resume = require("../models/Resume");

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

// Extract Text from Uploaded PDF

router.post(
    "/extract/:filename",
    authMiddleware,
    async (req, res) => {
        let parser;

        try {
            const filePath = require("path").join(
                __dirname,
                "../uploads/resumes",
                req.params.filename
            );

            if (!fs.existsSync(filePath)) {
                return res.status(404).json({
                    message: "Resume file not found"
                });
            }

            const dataBuffer = fs.readFileSync(filePath);

            parser = new PDFParse({
                data: dataBuffer
            });

            const pdfData = await parser.getText();
            
            const savedResume = await Resume.create({
                userId: req.user.userId,
                originalName: req.params.filename,
                filename: req.params.filename,
                filePath: filePath,
                extractedText: pdfData.text,
                totalPages: pdfData.pages.length
            });

            return res.status(200).json({
                message: "PDF text extracted and saved successfully",
                resumeId: savedResume._id,
                totalPages: pdfData.pages.length,
                extractedText: pdfData.text
            });
        } catch (error) {
            console.error("PDF extraction error:", error);

            return res.status(500).json({
                message: "Failed to extract PDF text"
            });

        } finally {
            if (parser) {
                await parser.destroy();
            }
        }
    }
);


module.exports = router;


