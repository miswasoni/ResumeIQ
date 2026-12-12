
const { PDFParse } = require("pdf-parse");
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const Resume = require("../models/Resume");
const { analyzeResume } = require("../services/aiService");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");


// Upload Resume to Cloudinary and save details in MongoDB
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

            // Upload PDF to Cloudinary
            const result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    {
                        folder: "resumeiq/resumes",
                        public_id: uniqueName + ".pdf",
                        resource_type: "raw",
                        type: "authenticated"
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

            // Save resume details in MongoDB Atlas
            const savedResume = await Resume.create({
                userId: req.user.userId,
                originalName: req.file.originalname,
                filename: uniqueName + ".pdf",
                cloudinaryPublicId: result.public_id,
                fileUrl: result.secure_url,
                extractedText: "",
                totalPages: 0
            });

            return res.status(201).json({
                message: "Resume uploaded and saved successfully",
                resume: {
                    resumeId: savedResume._id,
                    originalName: savedResume.originalName,
                    filename: savedResume.filename,
                    cloudinaryPublicId: savedResume.cloudinaryPublicId,
                    fileUrl: savedResume.fileUrl
                }
            });

        } catch (error) {
            console.error("Resume upload error:", error);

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
            // Find resume in MongoDB
            const resume = await Resume.findOne({
                filename: req.params.filename,
                userId: req.user.userId
            });

            if (!resume) {
                return res.status(404).json({
                    message: "Resume not found"
                });
            }

            // Generate temporary authenticated download URL
            const downloadUrl = cloudinary.utils.private_download_url(
                resume.cloudinaryPublicId,
                "pdf",
                {
                    resource_type: "raw",
                    type: "authenticated",
                    expires_at: Math.floor(Date.now() / 1000) + 60
                }
            );

            // Download PDF from Cloudinary
            const response = await fetch(downloadUrl);

            if (!response.ok) {
                throw new Error("Failed to download PDF from Cloudinary");
            }

            const dataBuffer = Buffer.from(
                await response.arrayBuffer()
            );

            // Extract PDF text
            parser = new PDFParse({
                data: dataBuffer
            });

            const pdfData = await parser.getText();

            // Update existing MongoDB document
            resume.extractedText = pdfData.text;
            resume.totalPages = pdfData.pages.length;

            await resume.save();

            return res.status(200).json({
                message: "PDF text extracted and saved successfully",
                resumeId: resume._id,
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

            resume.analysis = analysis;
            await resume.save();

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

// Get all resumes of logged-in user
router.get("/my-resumes", authMiddleware, async (req, res) => {
    try {
        const resumes = await Resume.find({
            userId: req.user.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Resumes fetched successfully",
            resumes
        });

    } catch (error) {
        console.error("Fetch resumes error:", error);

        return res.status(500).json({
            message: "Failed to fetch resumes"
        });
    }
});

// Delete resume from Cloudinary and MongoDB
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            userId: req.user.userId
        });

        if (!resume) {
            return res.status(404).json({
                message: "Resume not found"
            });
        }

        await cloudinary.uploader.destroy(
            resume.cloudinaryPublicId,
            {
                resource_type: "raw",
                type: "authenticated"
            }
        );

        await Resume.findByIdAndDelete(resume._id);

        return res.status(200).json({
            message: "Resume deleted successfully"
        });

    } catch (error) {
        console.error("Delete resume error:", error);

        return res.status(500).json({
            message: "Failed to delete resume"
        });
    }
});
module.exports = router;


