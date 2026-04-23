const express = require('express');
const router = express.Router();
const School = require('../models/School');

/**
 * Get all active schools
 * GET /api/schools
 * GET /api/schools?type=school (for grades 5-10)
 * GET /api/schools?type=college (for grades 11-12)
 * Public route - for registration dropdown
 */
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    
    const filter = { isActive: true };
    if (type) {
      filter.type = type;
    }
    
    const schools = await School.find(filter)
      .select('name type address')
      .sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      count: schools.length,
      data: schools
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * Get all users belonging to a school
 * GET /api/schools/:id/users
 * For teacher/admin dashboards
 */
router.get('/:id/users', async (req, res) => {
  try {
    const User = require('../models/User');
    
    // Find all users belonging to this school
    const users = await User.find({ school: req.params.id })
      .select('name email role grade section points badges level gamesCompleted assignedTeacher approvalStatus')
      .sort({ role: 1, grade: 1, name: 1 });
    
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * Get single school by ID
 * GET /api/schools/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const school = await School.findById(req.params.id);
    
    if (!school) {
      return res.status(404).json({
        success: false,
        message: 'School not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: school
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

/**
 * Create new school
 * POST /api/schools
 * Admin only (add auth middleware when ready)
 */
router.post('/', async (req, res) => {
  try {
    const school = await School.create(req.body);
    
    res.status(201).json({
      success: true,
      message: 'School created successfully',
      data: school
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
