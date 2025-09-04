-- db.sql
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS metrics;
DROP TABLE IF EXISTS attendance;

CREATE TABLE feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  attendance_percent INTEGER,
  task_completion INTEGER,
  community_engaged INTEGER
);

CREATE TABLE metrics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  parameter TEXT NOT NULL,
  value TEXT NOT NULL
);

CREATE TABLE attendance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  value INTEGER NOT NULL
);

-- Seed data for PCM project metrics
INSERT INTO metrics (parameter, value) VALUES
  ('Max Temp', '42°C'),
  ('Heat Flux', '5.2 W/m²'),
  ('Battery Stability', 'Stable');

-- Seed data for EV Club project
INSERT INTO projects (name, attendance_percent, task_completion, community_engaged) VALUES
  ('Daksh (EV Club)', 87, 92, 100);

-- Seed attendance data (mocked)
INSERT INTO attendance (date, value) VALUES
  ('2025-08-01', 80),
  ('2025-08-08', 85),
  ('2025-08-15', 90),
  ('2025-08-22', 87),
  ('2025-08-29', 92);