const express = require("express");
const notImplemented = require("./notImplemented");
const authMiddleware = require("../middlewares/authMiddleware");
const verificationController = require("../controllers/verificationController");

const router = express.Router();

router.use(authMiddleware);
router.get("/", verificationController.listVerifications);
router.get("/:id", verificationController.getVerification);
router.post("/:id/resubmit", notImplemented);

module.exports = router;
