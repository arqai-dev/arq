const express = require('express');
const router = express.Router();
const { validateTaskInput } = require('../middleware/validateInput');
const pool = require('../../config/database');

/**
 * CREATE Task
 * POST /api/tasks
 */
router.post('/api/tasks', validateTaskInput, async (req, res) => {
  try {
    const { title, description, type, priority, tags } = req.body;
    const result = await pool.query(
      `INSERT INTO tasks (title, description, type, priority, tags) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [title, description, type, priority, tags || []]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

/**
 * READ All Tasks with filtering
 * GET /api/tasks
 */
router.get('/api/tasks', async (req, res) => {
  try {
    const { status, type, priority, limit = 50, offset = 0 } = req.query;
    let query = 'SELECT * FROM tasks WHERE 1=1';
    const params = [];

    if (status) {
      query += ` AND status = $${params.length + 1}`;
      params.push(status);
    }
    if (type) {
      query += ` AND type = $${params.length + 1}`;
      params.push(type);
    }
    if (priority) {
      query += ` AND priority = $${params.length + 1}`;
      params.push(priority);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

/**
 * READ Single Task
 * GET /api/tasks/:id
 */
router.get('/api/tasks/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

/**
 * UPDATE Task
 * PUT /api/tasks/:id
 */
router.put('/api/tasks/:id', validateTaskInput, async (req, res) => {
  try {
    const { title, description, type, status, priority, tags } = req.body;
    const result = await pool.query(
      `UPDATE tasks 
       SET title = $1, description = $2, type = $3, status = $4, priority = $5, tags = $6, updated_at = NOW()
       WHERE id = $7 
       RETURNING *`,
      [title, description, type, status, priority, tags, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

/**
 * DELETE Task
 * DELETE /api/tasks/:id
 */
router.delete('/api/tasks/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING id',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

module.exports = router;
