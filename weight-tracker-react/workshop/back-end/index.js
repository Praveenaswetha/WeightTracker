const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get saved app settings (appearance & goal setup)
app.get('/api/settings', (req, res) => {
  try {
    const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch settings', details: err.message });
  }
});

// Update app settings (appearance & goal setup)
app.put('/api/settings', (req, res) => {
  const current = db.prepare('SELECT * FROM settings WHERE id = 1').get();
  const {
    appearance = current.appearance,
    unit = current.unit,
    diet = current.diet,
    goal_type = current.goal_type,
    pace = current.pace,
    cur_weight = current.cur_weight,
    tgt_weight = current.tgt_weight
  } = req.body || {};

  const normalizedAppearance = appearance === 'light' ? 'light' : 'dark';
  const normalizedUnit = unit === 'lbs' ? 'lbs' : 'kg';
  const normalizedDiet = diet === 'non-veg' ? 'non-veg' : 'veg';
  const normalizedGoal = goal_type === 'gain' ? 'gain' : 'loss';
  const normalizedPace = ['steady', 'moderate', 'intense'].includes(pace) ? pace : 'moderate';

  try {
    db.prepare(`
      UPDATE settings
      SET appearance = ?, unit = ?, diet = ?, goal_type = ?, pace = ?, cur_weight = ?, tgt_weight = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = 1
    `).run(
      normalizedAppearance,
      normalizedUnit,
      normalizedDiet,
      normalizedGoal,
      normalizedPace,
      String(cur_weight),
      String(tgt_weight)
    );

    const updated = db.prepare('SELECT * FROM settings WHERE id = 1').get();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update settings', details: err.message });
  }
});

// Fetch all records ordered by newest first
app.get('/api/items', (req, res) => {
  try {
    const items = db
      .prepare('SELECT * FROM items ORDER BY datetime(created_at) DESC, id DESC')
      .all();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items', details: err.message });
  }
});

// Validate input, insert a new record, and return HTTP 201
app.post('/api/items', (req, res) => {
  const {
    title,
    weight = null,
    unit = 'kg',
    goal_type = 'loss',
    tasks_completed = 0,
    total_tasks = 5,
    notes = ''
  } = req.body || {};

  if (typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });
  }

  let parsedWeight = null;
  if (weight !== null && weight !== undefined && weight !== '') {
    parsedWeight = Number(weight);
    if (!Number.isFinite(parsedWeight) || parsedWeight <= 0) {
      return res.status(400).json({ error: 'weight must be a positive number' });
    }
  }

  const normalizedUnit = unit === 'lbs' ? 'lbs' : 'kg';
  const normalizedGoal = goal_type === 'gain' ? 'gain' : 'loss';
  const parsedTasksCompleted = Number.isInteger(Number(tasks_completed))
    ? Math.max(0, Number(tasks_completed))
    : 0;
  const parsedTotalTasks = Number.isInteger(Number(total_tasks))
    ? Math.max(1, Number(total_tasks))
    : 5;
  const cleanNotes = typeof notes === 'string' ? notes.trim() : '';

  try {
    const result = db
      .prepare(
        `INSERT INTO items (title, weight, unit, goal_type, tasks_completed, total_tasks, notes)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        title.trim(),
        parsedWeight,
        normalizedUnit,
        normalizedGoal,
        parsedTasksCompleted,
        parsedTotalTasks,
        cleanNotes
      );

    const createdItem = db
      .prepare('SELECT * FROM items WHERE id = ?')
      .get(result.lastInsertRowid);

    res.status(201).json(createdItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item', details: err.message });
  }
});

// Delete a record by ID
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  try {
    const result = db.prepare('DELETE FROM items WHERE id = ?').run(id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ deleted: true, id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Weight Tracker backend listening on http://localhost:${PORT}`);
});
