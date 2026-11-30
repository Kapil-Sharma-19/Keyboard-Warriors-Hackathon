const express = require("express");
const notImplemented = require("./notImplemented");
const authController = require("../controllers/authController");

const router = express.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/verify-otp", notImplemented);

module.exports = router;
