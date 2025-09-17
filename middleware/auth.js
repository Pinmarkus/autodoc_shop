const { verifyToken } = require('../config/auth');
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const auth = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('x-auth-token');

    // Check if no token
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Verify token
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: 'Token is not valid' });
    }

    // Get user from database
    const user = await pool.query(
      'SELECT id, username, email, first_name, last_name, phone, created_at FROM users WHERE id = $1',
      [decoded.id]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({ message: 'User not found' });
    }

    // Add user to request object
    req.user = user.rows[0];
    next();
  } catch (err) {
    console.error('Authentication error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = auth;
