const {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");

const { randomUUID } = require("node:crypto");

const s3 = new S3Client({
  region: process.env.AWS_REGION,
});

const bucket = process.env.AWS_S3_BUCKET;

// Generate upload URL
async function generateUploadUrl(userId, fileType) {
  const key = `documents/${userId}/${randomUUID()}`;

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: fileType,
  });

  const url = await getSignedUrl(s3, command, {
    expiresIn: 900,
  });

  return { key, url };
}

// Generate download URL
async function generateDownloadUrl(key) {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key,
  });

  return getSignedUrl(s3, command, {
    expiresIn: 300,
  });
}

// Verify document exists
async function verifyDocument(key) {
  const response = await s3.send(
    new HeadObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );

  return {
    exists: true,
    size: response.ContentLength,
    contentType: response.ContentType,
  };
}

// Delete document
async function deleteDocument(key) {
  await s3.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );
}

module.exports = {
  generateUploadUrl,
  generateDownloadUrl,
  verifyDocument,
  deleteDocument,
};
