const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createUploadUrl,
  confirmUpload,
  getPreviewUrl,
  removeDocument,
} = require("../controllers/documentController");

const router = express.Router();

router.use(authMiddleware);

router.post("/upload-url", createUploadUrl);
router.post("/confirm", confirmUpload);
router.post("/preview", getPreviewUrl);
router.delete("/delete", removeDocument);

module.exports = router;
