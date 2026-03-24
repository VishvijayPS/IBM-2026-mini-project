const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const USER_SERVICE = "http://localhost:5001";
const VAULT_SERVICE = "http://localhost:5002";

// Register
app.post("/register", async (req, res) => {
    const response = await axios.post(`${USER_SERVICE}/register`, req.body);
    res.json(response.data);
});

// Login
app.post("/login", async (req, res) => {
    const response = await axios.post(`${USER_SERVICE}/login`, req.body);
    res.json(response.data);
});

// Save Password
app.post("/save", async (req, res) => {
    const response = await axios.post(`${VAULT_SERVICE}/save`, req.body);
    res.json(response.data);
});

// Get Passwords
app.get("/passwords/:user", async (req, res) => {
    const response = await axios.get(`${VAULT_SERVICE}/passwords/${req.params.user}`);
    res.json(response.data);
});

app.listen(5000, () => console.log("API Gateway running on 5000"));