const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * Register Route
 * POST /api/auth/register
 * Public route - anyone can register
 */
router.post('/register', register);

/**
 * Login Route
 * POST /api/auth/login
 * Public route - anyone can login
 */
router.post('/login', login);

/**
 * Get Current User Route
 * GET /api/auth/me
 * Protected route - requires authentication
 */
router.get('/me', authMiddleware, getMe);

module.exports = router;
