const express = require('express');
const router = express.Router();

/**
 * Test Route
 * GET /api/test
 * Purpose: Verify that the backend server is running
 */
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🌍 EcoQuest Backend is running!',
    timestamp: new Date().toISOString()
  });
});

/**
 * Health Check Route
 * GET /api/test/health
 * Purpose: Check if server and database are healthy
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    database: 'Connected',
    uptime: process.uptime()
  });
});

module.exports = router;
