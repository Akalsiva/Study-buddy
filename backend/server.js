const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 5000;
const SECRET_KEY = "studybuddy_secret";

app.use(cors());
app.use(express.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Akalya@14", // Use your password
  database: "studybuddy"
});

db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL");
  }
});

// ✅ Register Route
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 10);
  
  db.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [name, email, hashedPassword], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "User already exists or error occurred." });
    }
    res.status(200).json({ message: "User registered successfully!" });
  });
});

// ✅ Login Route
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err || results.length === 0) {
      return res.status(401).json({ message: "Invalid email" });
    }

    const user = results[0];
    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: "1d" });
    res.status(200).json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

// ✅ Get Courses Route
app.get("/api/courses", (req, res) => {
  db.query("SELECT * FROM courses", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching courses." });
    }
    res.json(results);
  });
});

// ✅ Dashboard Route (Authenticated)
app.get("/dashboard", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];  // Extract token from Authorization header

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    const userId = decoded.id;
    db.query("SELECT * FROM users WHERE id = ?", [userId], (err, results) => {
      if (err || results.length === 0) {
        return res.status(500).json({ message: "Error fetching user data" });
      }

      const user = results[0];
      res.json({ user });
    });
  });
});

// ✅ Save Note Route
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;
  db.query("INSERT INTO notes (title, content) VALUES (?, ?)", [title, content], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error saving note." });
    }
    res.status(200).json({ message: "Note saved." });
  });
});

// ✅ Get Notes Route
app.get("/api/notes", (req, res) => {
  db.query("SELECT * FROM notes", (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching notes." });
    res.json(results);
  });
});

// ✅ Save Progress Route
app.post("/api/progress", (req, res) => {
  const { course_id, completed } = req.body;
  db.query("INSERT INTO progress (course_id, completed) VALUES (?, ?) ON DUPLICATE KEY UPDATE completed = ?", [course_id, completed, completed], (err, result) => {
    if (err) return res.status(500).json({ message: "Error saving progress." });
    res.status(200).json({ message: "Progress saved." });
  });
});

// ✅ Get Progress Route
app.get("/api/progress", (req, res) => {
  db.query("SELECT * FROM progress", (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching progress." });
    res.json(results);
  });
});

// ✅ Default Route
app.get("/", (req, res) => {
  res.send("StudyBuddy backend is running ✅");
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
