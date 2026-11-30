const {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  DeleteObjectCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { randomUUID } = require("node:crypto");

let s3;

function getStorageConfig() {
  const { AWS_REGION: region, AWS_S3_BUCKET: bucket } = process.env;

  if (!region || !bucket) {
    throw new Error("Set AWS_REGION and AWS_S3_BUCKET to use document storage.");
  }

  if (!s3) {
    s3 = new S3Client({ region });
  }

  return { s3, bucket };
}

// Generate upload URL
async function generateUploadUrl(userId, fileType) {
  const { s3, bucket } = getStorageConfig();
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
  const { s3, bucket } = getStorageConfig();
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
  const { s3, bucket } = getStorageConfig();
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

async function downloadDocument(key) {
  const { s3, bucket } = getStorageConfig();
  const response = await s3.send(
    new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );

  return Buffer.from(await response.Body.transformToByteArray());
}

// Delete document
async function deleteDocument(key) {
  const { s3, bucket } = getStorageConfig();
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
  downloadDocument,
  deleteDocument,
};
