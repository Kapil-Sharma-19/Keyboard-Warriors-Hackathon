const mongoose = require("mongoose");

async function connectDB() {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!mongoUri) {
        throw new Error("Set MONGODB_URI to connect to MongoDB.");
    }

    const connection = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${connection.connection.host}`);
}

module.exports = connectDB;