const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const userController = require('../controllers/userController');

/**
 * IMPORTANT: Static routes MUST come before :id parameter routes
 */

/**
 * Get leaderboard (sorted by points)
 * GET /api/users/leaderboard?limit=20
 * Protected
 */
router.get('/leaderboard', authMiddleware, async (req, res) => {
  try {
    const { limit } = req.query;
    const filter = { role: 'student' };
    
    if (req.user.role === 'student' || req.user.role === 'teacher') {
      filter.school = req.user.school;
      if (req.user.role === 'student') filter.grade = req.user.grade;
      if (req.user.role === 'teacher' && req.user.assignedGrades) {
        filter.grade = { $in: req.user.assignedGrades };
      }
    } else if (req.user.role === 'admin') {
      filter.school = req.user.school;
    }

    const resultLimit = Math.min(parseInt(limit) || 50, 100);

    const users = await User.find(filter)
      .select('name grade points badges level gamesCompleted')
      .sort({ points: -1 })
      .limit(resultLimit);

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Update user game progress
 * PUT /api/users/game-progress
 */
router.put('/game-progress', authMiddleware, async (req, res) => {
  try {
    const { points, badges, gamesCompleted } = req.body;

    const updateData = { $inc: { points: points || 0 } };

    if (badges && badges.length > 0) {
      updateData.$addToSet = { badges: { $each: badges } };
    }

    if (gamesCompleted) {
      updateData.$inc.gamesCompleted = 1;
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true }
    ).select('-password');

    // Calculate level based on points
    const newLevel = Math.floor(user.points / 100) + 1;
    if (newLevel !== user.level) {
      user.level = newLevel;
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: 'Progress updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Update user points
 * PUT /api/users/points
 */
router.put('/points', authMiddleware, async (req, res) => {
  try {
    const { points } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $inc: { points: points } },
      { new: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Points updated successfully',
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Admin-only: Get all users
 * GET /api/users
 */
router.get('/', authMiddleware, roleMiddleware('admin'), userController.getAllUsers);

/**
 * Admin-only: Create user
 * POST /api/users
 */
router.post('/', authMiddleware, roleMiddleware('admin'), userController.createUser);

/**
 * Get user profile with school info
 * GET /api/users/:id/profile
 */
router.get('/:id/profile', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('name email grade school points badges level gamesCompleted')
      .populate('school', 'name type address');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Get user by ID
 * GET /api/users/:id
 */
router.get('/:id', authMiddleware, userController.getUserById);

/**
 * Update user (admin only)
 * PUT /api/users/:id
 */
router.put('/:id', authMiddleware, roleMiddleware('admin'), userController.updateUser);

/**
 * Delete user (admin only)
 * DELETE /api/users/:id
 */
router.delete('/:id', authMiddleware, roleMiddleware('admin'), userController.deleteUser);

module.exports = router;
