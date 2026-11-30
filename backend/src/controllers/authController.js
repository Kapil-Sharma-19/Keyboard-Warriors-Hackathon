const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordSaltRounds = 12;

function createAccessToken(userId) {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error("Set JWT_SECRET before using authentication routes.");
    }

    return jwt.sign({ sub: userId }, secret, { expiresIn: "1h" });
}

async function signup(req, res) {
    const { name, email, password } = req.body || {};
    const normalizedName = typeof name === "string" ? name.trim() : "";
    const normalizedEmail =
        typeof email === "string" ? email.trim().toLowerCase() : "";

    if (
        !normalizedName ||
        normalizedName.length > 100 ||
        !emailPattern.test(normalizedEmail) ||
        normalizedEmail.length > 254 ||
        typeof password !== "string" ||
        Buffer.byteLength(password, "utf8") < 8 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        return res.status(400).json({
            error: "Provide a name, valid email, and password between 8 and 72 bytes.",
        });
    }

    const passwordHash = await bcrypt.hash(password, passwordSaltRounds);

    try {
        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            passwordHash,
        });

        return res.status(201).json({
            message: "Account created. Email verification is not available yet.",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                emailVerified: user.emailVerified,
            },
        });
    } catch (error) {
        if (error && error.code === 11000) {
            return res
                .status(409)
                .json({ error: "An account with this email already exists." });
        }

        throw error;
    }
}

async function login(req, res) {
    const { email, password } = req.body || {};

    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        Buffer.byteLength(password, "utf8") > 72 ||
        !emailPattern.test(email.trim())
    ) {
        return res.status(400).json({ error: "Provide a valid email and password." });
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase(),
    }).select("+passwordHash");

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = createAccessToken(user.id);

    return res.json({
        token,
        tokenType: "Bearer",
        expiresIn: "1h",
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            emailVerified: user.emailVerified,
        },
    });
}

module.exports = { signup, login };
