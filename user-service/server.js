const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];

// Register
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    const userExists = users.find(u => u.username === username);
    if (userExists) return res.json({ message: "User already exists" });

    users.push({ username, password });
    res.json({ message: "User registered successfully" });
});

// Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);
    if (!user) return res.json({ message: "Invalid credentials" });

    res.json({ message: "Login successful" });
});

app.listen(5001, () => console.log("User Service running on 5001"));