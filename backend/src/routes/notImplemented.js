function notImplemented(req, res) {
    res.status(501).json({
        error: "Not implemented",
        message: `${req.method} ${req.originalUrl} is not implemented yet.`,
    });
}

module.exports = notImplemented;
