const mongoose = require("mongoose");
const Verification = require("../models/Verification");

const verificationFields = "_id status checks createdAt updatedAt";

async function listVerifications(req, res) {
    const verifications = await Verification.find({ user: req.user.id })
        .select(verificationFields)
        .sort({ createdAt: -1 })
        .lean();

    return res.json({ verifications });
}

async function getVerification(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: "Invalid verification ID." });
    }

    const verification = await Verification.findOne({
        _id: req.params.id,
        user: req.user.id,
    })
        .select(verificationFields)
        .lean();

    if (!verification) {
        return res.status(404).json({ error: "Verification not found." });
    }

    return res.json({ verification });
}

module.exports = { listVerifications, getVerification };
