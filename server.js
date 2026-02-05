const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const db = new sqlite3.Database('./users.db');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// 1. Create Database Table
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        user_id TEXT PRIMARY KEY,
        password TEXT,
        first_name TEXT,
        last_name TEXT,
        address TEXT,
        gender TEXT,
        phone TEXT,
        email TEXT
    )`);
});

// 2. Form Submission & Validation
app.post('/register', (req, res) => {
    const { uid, pwd, fn, ln, addr, gen, ph, email } = req.body;

    // Validation Logic
    if (uid.includes(" ")) return res.send("Error: User ID cannot have spaces.");
    if (!/[A-Z]/.test(pwd) || !/[0-9]/.test(pwd) || !/[!@#$%^&*]/.test(pwd)) {
        return res.send("Error: Password must contain Uppercase, Number, and Special Character.");
    }
    if (!email.includes("@")) return res.send("Error: Invalid Email format.");

    const stmt = db.prepare("INSERT INTO users VALUES (?,?,?,?,?,?,?,?)");
    stmt.run(uid, pwd, fn, ln, addr, gen, ph, email, (err) => {
        if (err) return res.send("Error: User ID already exists.");
        res.send("<h1>Success!</h1><p>Record added to SQLite database.</p><a href='/'>Go Back</a>");
    });
    stmt.finalize();
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));