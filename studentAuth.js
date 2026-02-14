const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const ACCESS_SECRET = "ACCESS_TOKEN";
const REFRESH_SECRET = "REFRESH_TOKEN";

// LOGIN
router.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password required"
        });
    }

    const user = { name: username };

    const accessToken = jwt.sign(user, ACCESS_SECRET, {
        expiresIn: "10s",
    });

    const refreshToken = jwt.sign(user, REFRESH_SECRET, {
        expiresIn: "24h",
    });

    res.json({ accessToken, refreshToken });
});

// REFRESH TOKEN
router.post("/token", (req, res) => {
    const { refreshToken } = req.body;

    if (!refreshToken) return res.sendStatus(401);

    jwt.verify(refreshToken, REFRESH_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);

        const accessToken = jwt.sign(
            { name: user.name },
            ACCESS_SECRET,
            { expiresIn: "10s" }
        );

        res.json({ accessToken });
    });
});

// LOGOUT
router.delete("/logout", (req, res) => {
    res.json({ message: "Logged out successfully" });
});

module.exports = router;
