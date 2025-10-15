const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// SQLite setup
const db = new sqlite3.Database('./database.db');
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    dob TEXT,
    phone TEXT,
    email TEXT,
    username TEXT UNIQUE
  )`);
});

// Signup route
app.post('/signup', (req, res) => {
  const { name, dob, phone, email, username } = req.body;
  db.get(`SELECT * FROM students WHERE username = ?`, [username], (err, row) => {
    if (row) {
      res.json({ status: 'exists' });
    } else {
      db.run(`INSERT INTO students (name, dob, phone, email, username) VALUES (?, ?, ?, ?, ?)`,
        [name, dob, phone, email, username],
        err => {
          if (err) return res.status(500).json({ status: 'error' });
          res.json({ status: 'success', name });
        });
    }
  });
});

// Login route
app.post('/login', (req, res) => {
  const { username, dob } = req.body;
  db.get(`SELECT * FROM students WHERE username = ? AND dob = ?`, [username, dob], (err, row) => {
    if (row) {
      res.json({ status: 'success' });
    } else {
      res.json({ status: 'fail' });
    }
  });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));