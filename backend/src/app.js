const express = require("express");
const apiRouter = require("./routes");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.use("/api", apiRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

app.use((error, req, res, next) => {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    const status =
        Number.isInteger(error.status) && error.status >= 400 && error.status < 500
            ? error.status
            : 500;

    return res.status(status).json({
        error: status === 500 ? "Internal server error." : error.message,
    });
});

module.exports = app;
