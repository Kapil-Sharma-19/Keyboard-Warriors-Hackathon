const express = require("express");
const authRoutes = require("./authRoutes");
const documentRoutes = require("./documentRoutes");
const verificationRoutes = require("./verificationRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/documents", documentRoutes);
router.use("/verifications", verificationRoutes);

module.exports = router;
