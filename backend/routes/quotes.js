import express from 'express';
import { auth } from '../middleware/authMiddleware.js';
import pool from '../config/db.js';

const router = express.Router();

// GET all quotes of logged-in user
router.get('/', auth, async (req, res) => {
  const userId = req.user.id;

  try {
    const result = await pool.query('SELECT * FROM quotes WHERE user_id = $1', [userId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new quote for a user
// POST a new quote for a user
router.post('/user/:userId', auth, async (req, res) => {
  const { text, mood } = req.body;
  const { userId } = req.params;

  // Ensure the userId in URL matches the logged-in user
  if (parseInt(userId) !== req.user.id) {
    return res.status(403).json({ error: "Forbidden: user mismatch" });
  }

  try {
    const result = await pool.query(
      'INSERT INTO quotes (text, mood, user_id) VALUES ($1, $2, $3) RETURNING *',
      [text, mood, userId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log("QUOTE INSERT ERROR:", err);
    res.status(400).json({ message: err.message });
  }
});


export default router;
