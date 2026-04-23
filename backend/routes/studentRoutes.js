const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

/**
 * Get Student Dashboard
 * GET /api/student/dashboard
 * Protected - Only students can access
 */
router.get('/dashboard', authMiddleware, roleMiddleware('student'), (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Student Dashboard',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

/**
 * Get Student Profile
 * GET /api/student/profile
 * Protected - Only students can access
 */
router.get('/profile', authMiddleware, roleMiddleware('student'), (req, res) => {
  res.json({
    success: true,
    message: 'Student Profile',
    data: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      createdAt: req.user.createdAt
    }
  });
});

module.exports = router;
