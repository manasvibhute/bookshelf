import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// GET all books for a user
router.get('/user/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    const result = await pool.query('SELECT * FROM books WHERE user_id = $1', [userId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a book for a user
router.post('/user/:userId', async (req, res) => {
  const { userId } = req.params;
  let { title, author, genre, status, rating, cover, remark } = req.body;

  status = status || 'Want to Read';
  cover = cover || null;
  rating = status === 'Finished' ? rating : null;
  remark = status === 'Finished' ? remark : null;

  try {
    const result = await pool.query(
      `INSERT INTO books (title, author, genre, status, rating, cover, review, user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [title, author, genre, status, rating, cover, remark, userId]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err); // IMPORTANT — shows actual error!
    res.status(400).json({ message: err.message });
  }
});


export default router;
