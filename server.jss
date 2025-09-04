// server.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const sqlite3 = require('better-sqlite3');
const app = express();
const PORT = process.env.PORT || 3000;

// SQLite setup
const db = new sqlite3(path.join(__dirname, 'portfolio.db'));
const fs = require('fs');
const dbSchema = fs.readFileSync(path.join(__dirname, 'db.sql'), 'utf8');
db.exec(dbSchema);

// Middleware
app.use(express.static(__dirname));
app.use(express.json());

// Resume URL endpoint
app.get('/api/resume-url', (req, res) => {
  res.json({ url: process.env.RESUME_URL || 'https://drive.google.com/your-resume-link' });
});

// Feedback POST endpoint
app.post('/api/feedback', (req, res) => {
  const { name, email, role, message } = req.body;
  if (!name || !email || !role || !message) {
    return res.status(400).json({ error: 'All fields required.' });
  }
  try {
    db.prepare('INSERT INTO feedback (name, email, role, message, created_at) VALUES (?, ?, ?, ?, datetime("now"))')
      .run(name, email, role, message);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error.' });
  }
});

// Metrics GET endpoint
app.get('/api/metrics', (req, res) => {
  // Mocked data for chart and cards
  const metrics = db.prepare('SELECT parameter, value FROM metrics').all();
  const club = db.prepare('SELECT * FROM projects WHERE name = ?').get('Daksh (EV Club)');
  const attendance = db.prepare('SELECT date, value FROM attendance ORDER BY date').all();
  res.json({
    metrics,
    club: {
      attendance_percent: club.attendance_percent,
      task_completion: club.task_completion,
      community_engaged: club.community_engaged
    },
    attendance
  });
});

// Fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});