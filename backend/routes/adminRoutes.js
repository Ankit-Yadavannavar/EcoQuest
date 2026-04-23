const express = require('express');
const router = express.Router();
const {
  getPendingTeachers,
  getPendingStudents,
  getPendingAdmins,
  approveTeacher,
  rejectTeacher,
  approveUser,
  rejectUser,
  getAllTeachers,
  assignStudentToTeacher,
  bulkAssignStudents,
  getUnassignedStudents,
  getAssignments,
  removeAssignment,
  getSchoolStats,
  getGlobalAnalytics,
  getAllSchools,
  getSchoolUsers,
  createSchool,
  deleteSchool
} = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All routes require authentication and admin or superadmin role
router.use(authMiddleware);
router.use(roleMiddleware('admin', 'superadmin'));

/**
 * Stats
 */
router.get('/stats', getSchoolStats);
router.get('/global-analytics', getGlobalAnalytics);

/**
 * Superadmin School Management
 */
router.get('/schools', getAllSchools);
router.get('/schools/:id/users', getSchoolUsers);
router.post('/schools', createSchool);
router.delete('/schools/:id', deleteSchool);

/**
 * Pending Approval Routes
 */
router.get('/pending-teachers', getPendingTeachers);
router.get('/pending-students', getPendingStudents);
router.get('/pending-admins', getPendingAdmins);

/**
 * Teacher management
 */
router.get('/teachers', getAllTeachers);

/**
 * Universal Approve/Reject (works for student, teacher, admin)
 */
router.put('/approve-user/:userId', approveUser);
router.put('/reject-user/:userId', rejectUser);

// Legacy teacher-specific routes (backwards compat)
router.put('/approve-teacher/:teacherId', approveTeacher);
router.put('/reject-teacher/:teacherId', rejectTeacher);

/**
 * Student-Teacher Assignment Routes
 */
router.put('/assign-student', assignStudentToTeacher);
router.put('/bulk-assign', bulkAssignStudents);
router.get('/unassigned-students', getUnassignedStudents);
router.get('/assignments', getAssignments);
router.put('/remove-assignment/:studentId', removeAssignment);

module.exports = router;
