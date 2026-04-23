const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const teacherController = require('../controllers/teacherController');

/**
 * Get Teacher Dashboard
 * GET /api/teacher/dashboard
 * Protected - Only teachers can access
 */
router.get('/dashboard', authMiddleware, roleMiddleware('teacher'), (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Teacher Dashboard',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

/**
 * Get Teacher's Students
 * GET /api/teacher/students
 * Protected - Only teachers can access
 */
router.get('/students', authMiddleware, roleMiddleware('teacher'), teacherController.getTeacherStudents);
router.get('/pending-students', authMiddleware, roleMiddleware('teacher'), teacherController.getPendingStudents);
router.put('/approve-student/:studentId', authMiddleware, roleMiddleware('teacher'), teacherController.approveStudent);
router.put('/reject-student/:studentId', authMiddleware, roleMiddleware('teacher'), teacherController.rejectStudent);

module.exports = router;
