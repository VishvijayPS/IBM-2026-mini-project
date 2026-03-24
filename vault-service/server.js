const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let vault = [];

// Save Password
app.post("/save", (req, res) => {
    const { username, site, password } = req.body;

    vault.push({ username, site, password });

    res.json({ message: "Password saved" });
});

// Get Passwords
app.get("/passwords/:username", (req, res) => {
    const data = vault.filter(v => v.username === req.params.username);
    res.json(data);
});

app.listen(5002, () => console.log("Vault Service running on 5002"));