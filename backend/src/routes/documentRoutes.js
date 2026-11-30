const express = require("express");
const notImplemented = require("./notImplemented");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/upload", authMiddleware, notImplemented);

module.exports = router;
