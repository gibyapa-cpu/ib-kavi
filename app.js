const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

// Import routes
const studentAuth = require("./studentAuth");

// Middleware
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/auth", studentAuth);

// Test protected route
const authenticateToken = require("./studentService");

app.get("/profile", authenticateToken, (req, res) => {
    res.json({
        message: "Protected profile data",
        user: req.user
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
``
