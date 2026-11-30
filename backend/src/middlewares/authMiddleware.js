const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
    const authorization = req.get("authorization");

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Authentication required." });
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        return next(new Error("Set JWT_SECRET to enable authenticated routes."));
    }

    try {
        const payload = jwt.verify(authorization.slice(7), secret);

        if (
            !payload ||
            typeof payload === "string" ||
            typeof payload.sub !== "string"
        ) {
            return res.status(401).json({ error: "Invalid or expired token." });
        }

        req.user = { id: payload.sub };
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ error: "Invalid or expired token." });
        }

        return next(error);
    }
}

module.exports = authMiddleware;
