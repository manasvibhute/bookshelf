import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import { auth } from './middleware/authMiddleware.js';
import bookRoutes from './routes/books.js';
import quoteRoutes from './routes/quotes.js';
import pool from './config/db.js';

dotenv.config();
const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// --- ROUTES ---
app.use('/api/auth', authRoutes);

app.use('/api/books', bookRoutes);
app.use('/api/quotes', quoteRoutes);

// --- PROTECTED ROUTE ---
app.get('/api/protected', auth, (req, res) => {
    res.json({ msg: 'You accessed a protected route!', userId: req.user.id });
});

// --- START SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
