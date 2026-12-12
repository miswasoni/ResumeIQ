
const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        originalName: {
            type: String,
            required: true
        },

        filename: {
            type: String,
            required: true
        },

        cloudinaryPublicId: {
            type: String,
            required: true
        },

        fileUrl: {
            type: String,
            required: true
        },

        extractedText: {
            type: String,
            default: ""
        },

        totalPages: {
            type: Number,
            default: 0
        },
        analysis: {
            type: mongoose.Schema.Types.Mixed,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Resume", resumeSchema);
