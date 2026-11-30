const {
  generateUploadUrl,
  generateDownloadUrl,
  verifyDocument,
  deleteDocument,
} = require("../services/storage/s3storage");

const MAX_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "application/pdf"];

function ownsDocument(userId, key) {
  return typeof key === "string" && key.startsWith(`documents/${userId}/`);
}

async function createUploadUrl(req, res) {
  try {
    const userId = req.user.id;
    const { fileType, fileSize } = req.body;

    if (!ALLOWED_TYPES.includes(fileType)) {
      return res.status(400).json({
        message: "Unsupported file type",
      });
    }

    if (!Number.isFinite(fileSize) || fileSize <= 0 || fileSize > MAX_SIZE) {
      return res.status(400).json({
        message: "Maximum file size is 5 MB",
      });
    }

    const result = await generateUploadUrl(userId, fileType);

    res.status(200).json(result);
  } catch (error) {
    console.error("Failed to generate upload URL:", error);

    res.status(500).json({
      message: "Failed to generate upload URL",
    });
  }
}

async function confirmUpload(req, res) {
  try {
    const { key } = req.body;

    if (!ownsDocument(req.user.id, key)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const document = await verifyDocument(key);

    if (
      document.size <= 0 ||
      document.size > MAX_SIZE ||
      !ALLOWED_TYPES.includes(document.contentType)
    ) {
      await deleteDocument(key);

      return res.status(400).json({
        message: "Invalid uploaded document",
      });
    }

    // TODO: Save document metadata in MongoDB.
    // TODO: Add document to BullMQ queue.

    res.status(200).json({
      message: "Document uploaded successfully",
      key,
      document,
    });
  } catch (error) {
    console.error("Document confirmation failed:", error);

    res.status(500).json({
      message: "Document confirmation failed",
    });
  }
}

async function getPreviewUrl(req, res) {
  try {
    const { key } = req.body;

    if (!ownsDocument(req.user.id, key)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const url = await generateDownloadUrl(key);

    res.status(200).json({ url });
  } catch (error) {
    console.error("Failed to generate preview URL:", error);
    res.status(500).json({
      message: "Failed to generate preview URL",
    });
  }
}

async function removeDocument(req, res) {
  try {
    const { key } = req.body;

    if (!ownsDocument(req.user.id, key)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    await deleteDocument(key);

    res.status(200).json({
      message: "Document deleted successfully",
    });
  } catch (error) {
    console.error("Failed to delete document:", error);
    res.status(500).json({
      message: "Failed to delete document",
    });
  }
}

module.exports = {
  createUploadUrl,
  confirmUpload,
  getPreviewUrl,
  removeDocument,
};
