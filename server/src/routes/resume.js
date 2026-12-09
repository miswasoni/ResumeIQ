const fs = require("fs");
const { PDFParse } = require("pdf-parse");
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const Resume = require("../models/Resume");
const { analyzeResume } = require("../services/aiService");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");

// Upload Resume to Cloudinary
router.post(
    "/upload",
    authMiddleware,
    upload.single("resume"),
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    message: "Please upload a PDF resume"
                });
            }

            const uniqueName =
                Date.now() + "-" + Math.round(Math.random() * 1E9);

            const result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    {
                        folder: "resumeiq/resumes",
                        public_id: uniqueName,
                        resource_type: "raw"
                    },
                    (error, result) => {
                        if (error) {
                            return reject(error);
                        }

                        resolve(result);
                    }
                );

                Readable.from(req.file.buffer).pipe(stream);
            });

            return res.status(201).json({
                message: "Resume uploaded successfully to Cloudinary",
                file: {
                    originalName: req.file.originalname,
                    filename: result.public_id.split("/").pop(),
                    cloudinaryPublicId: result.public_id,
                    fileUrl: result.secure_url,
                    size: result.bytes
                }
            });

        } catch (error) {
            console.error("Cloudinary upload error:", error);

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


 
// Analyze Resume using Gemini AI

router.post(
    "/analyze/:filename",
    authMiddleware,
    async (req, res) => {
        try {
            const resume = await Resume.findOne({
                filename: req.params.filename,
                userId: req.user.userId
            });

            if (!resume) {
                return res.status(404).json({
                    message: "Resume not found"
                });
            }

            if (!resume.extractedText) {
                return res.status(400).json({
                    message: "Resume text not extracted yet"
                });
            }

            const analysis = await analyzeResume(
                resume.extractedText
            );

            return res.status(200).json({
                message: "Resume analyzed successfully",
                resumeId: resume._id,
                filename: resume.filename,
                analysis: analysis
            });

        } catch (error) {
            console.error("Resume analysis error:", error);

            return res.status(500).json({
                message: "Failed to analyze resume"
            });
        }
    }
);


module.exports = router;


