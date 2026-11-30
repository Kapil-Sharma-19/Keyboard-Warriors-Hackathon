const mongoose = require("mongoose");

const verificationStatuses = [
    "PENDING",
    "PROCESSING",
    "VERIFIED",
    "RESUBMISSION_REQUIRED",
    "REVIEW_REQUIRED",
    "UNVERIFIED",
    "FAILED",
];

const checkSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        status: {
            type: String,
            enum: ["PASSED", "FAILED", "PENDING"],
            required: true,
        },
        reason: { type: String },
    },
    { _id: false }
);

const verificationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        status: {
            type: String,
            enum: verificationStatuses,
            default: "PENDING",
            required: true,
        },
        checks: {
            type: [checkSchema],
            default: [],
        },
    },
    { timestamps: true }
);

module.exports =
    mongoose.models.Verification ||
    mongoose.model("Verification", verificationSchema);
