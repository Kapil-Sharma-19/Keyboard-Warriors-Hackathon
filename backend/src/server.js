require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const port = process.env.PORT ? Number(process.env.PORT) : undefined;

async function startServer() {
    await connectDB();

    const server = app.listen(port, () => {
        console.log(`VeriFlow API listening on port ${server.address().port}`);
    });
}

startServer().catch((error) => {
    console.error("Failed to start VeriFlow API:", error);
    process.exitCode = 1;
});