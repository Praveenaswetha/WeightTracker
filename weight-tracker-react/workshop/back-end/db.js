const path = require('path');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent read/write reliability
db.pragma('journal_mode = WAL');

// Initialize table(s) tailored to the Weight Tracker data model
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    weight REAL,
    unit TEXT NOT NULL DEFAULT 'kg',
    goal_type TEXT NOT NULL DEFAULT 'loss',
    tasks_completed INTEGER NOT NULL DEFAULT 0,
    total_tasks INTEGER NOT NULL DEFAULT 5,
    notes TEXT DEFAULT '',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Seed 2 sample rows if the table is empty
const rowCount = db.prepare('SELECT COUNT(*) AS count FROM items').get().count;
if (rowCount === 0) {
  const insert = db.prepare(`
    INSERT INTO items (title, weight, unit, goal_type, tasks_completed, total_tasks, notes)
    VALUES (@title, @weight, @unit, @goal_type, @tasks_completed, @total_tasks, @notes)
  `);

  const seedRows = [
    {
      title: 'Day 1 Morning Check-In',
      weight: 80.0,
      unit: 'kg',
      goal_type: 'loss',
      tasks_completed: 5,
      total_tasks: 5,
      notes: 'Completed all 4 meals and 40 min brisk walk + squats.'
    },
    {
      title: 'Day 2 Morning Check-In',
      weight: 79.8,
      unit: 'kg',
      goal_type: 'loss',
      tasks_completed: 4,
      total_tasks: 5,
      notes: 'Steady progress on moderate 500 kcal deficit.'
    }
  ];

  const seedTransaction = db.transaction((rows) => {
    for (const row of rows) {
      insert.run(row);
    }
  });

  seedTransaction(seedRows);
}

// Initialize settings table for appearance & goal setup
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    appearance TEXT NOT NULL DEFAULT 'dark',
    unit TEXT NOT NULL DEFAULT 'kg',
    diet TEXT NOT NULL DEFAULT 'veg',
    goal_type TEXT NOT NULL DEFAULT 'loss',
    pace TEXT NOT NULL DEFAULT 'moderate',
    cur_weight TEXT NOT NULL DEFAULT '80',
    tgt_weight TEXT NOT NULL DEFAULT '72',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const settingsCount = db.prepare('SELECT COUNT(*) AS count FROM settings').get().count;
if (settingsCount === 0) {
  db.prepare(`
    INSERT INTO settings (id, appearance, unit, diet, goal_type, pace, cur_weight, tgt_weight)
    VALUES (1, 'dark', 'kg', 'veg', 'loss', 'moderate', '80', '72')
  `).run();
}

module.exports = db;
