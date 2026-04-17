const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "password",
    database: "grocery"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected");
});

// Register
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
    db.query(sql, [username, password], (err) => {
        if (err) return res.send(err);
        res.send("User Registered");
    });
});

// Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM users WHERE username=? AND password=?";
    db.query(sql, [username, password], (err, result) => {
        if (result.length > 0) {
            res.send("Login Success");
        } else {
            res.send("Invalid Credentials");
        }
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
