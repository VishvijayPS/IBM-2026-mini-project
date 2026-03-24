const express = require("express");

const app = express();
app.use(express.json());

app.post("/notify", (req, res) => {
    console.log("Notification:", req.body.message);
    res.json({ message: "Notification logged" });
});

app.listen(5003, () => console.log("Notification Service running on 5003"));