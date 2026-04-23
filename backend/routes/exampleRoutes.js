/**
 * Example Route Structure (Not Full Implementation)
 * Shows how to use the enhanced architecture
 */

const express = require('express');
const router = express.Router();
const { 
  authMiddleware, 
  checkTeacherApproval, 
  checkSchoolAccess,
  roleMiddleware,
  adminSchoolAccess 
} = require('../middleware/enhancedMiddleware');

// ============================================
// REGISTRATION EXAMPLES
// ============================================

/**
 * Student Registration
 * POST /api/auth/register/student
 * Body: { name, email, password, schoolId, grade }
 */
router.post('/register/student', async (req, res) => {
  // 1. Validate schoolId exists
  // 2. Create user with role='student', grade, school
  // 3. Student gets immediate access (no approval needed)
  // 4. Return token
});

/**
 * Teacher Registration
 * POST /api/auth/register/teacher
 * Body: { name, email, password, schoolId, subject }
 */
router.post('/register/teacher', async (req, res) => {
  // 1. Validate schoolId exists
  // 2. Create user with role='teacher', approvalStatus='pending'
  // 3. Return message: "Account created, pending approval"
  // 4. Do NOT return token (cannot login until approved)
});

// ============================================
// LOGIN EXAMPLE
// ============================================

/**
 * Login
 * POST /api/auth/login
 * Body: { email, password }
 */
router.post('/login', async (req, res) => {
  // 1. Find user by email
  // 2. Verify password
  // 3. Check if teacher: verify approvalStatus === 'approved'
  // 4. If pending/rejected: return error with status
  // 5. Generate JWT token
  // 6. Return token + user data
});

// ============================================
// TEACHER APPROVAL ROUTES (Admin Only)
// ============================================

/**
 * Get pending teachers from admin's school
 * GET /api/admin/pending-teachers
 */
router.get('/pending-teachers', 
  authMiddleware, 
  roleMiddleware(['admin']),
  async (req, res) => {
    // 1. Find teachers where:
    //    - school = req.user.school
    //    - approvalStatus = 'pending'
    // 2. Return list with teacher details
  }
);

/**
 * Approve teacher
 * PUT /api/admin/approve-teacher/:teacherId
 */
router.put('/approve-teacher/:teacherId',
  authMiddleware,
  roleMiddleware(['admin']),
  adminSchoolAccess,
  async (req, res) => {
    // 1. Find teacher by ID
    // 2. Verify teacher belongs to admin's school
    // 3. Update:
    //    - approvalStatus = 'approved'
    //    - approvedBy = req.user._id
    //    - approvedAt = Date.now()
    // 4. Send notification to teacher
    // 5. Return success
  }
);

/**
 * Reject teacher
 * PUT /api/admin/reject-teacher/:teacherId
 * Body: { reason }
 */
router.put('/reject-teacher/:teacherId',
  authMiddleware,
  roleMiddleware(['admin']),
  adminSchoolAccess,
  async (req, res) => {
    // 1. Find teacher by ID
    // 2. Verify teacher belongs to admin's school
    // 3. Update:
    //    - approvalStatus = 'rejected'
    //    - rejectionReason = req.body.reason
    // 4. Send notification to teacher
    // 5. Return success
  }
);

// ============================================
// TEACHER ROUTES (Approved Teachers Only)
// ============================================

/**
 * Teacher Dashboard
 * GET /api/teacher/dashboard
 */
router.get('/dashboard',
  authMiddleware,
  roleMiddleware(['teacher']),
  checkTeacherApproval, // Blocks if not approved
  async (req, res) => {
    // 1. Get teacher's school students
    // 2. Get analytics
    // 3. Return dashboard data
  }
);

/**
 * Get students from teacher's school
 * GET /api/teacher/students
 */
router.get('/students',
  authMiddleware,
  roleMiddleware(['teacher']),
  checkTeacherApproval,
  async (req, res) => {
    // 1. Find students where school = req.user.school
    // 2. Return student list
  }
);

// ============================================
// STUDENT ROUTES
// ============================================

/**
 * School Leaderboard (Students from same school)
 * GET /api/students/leaderboard
 */
router.get('/leaderboard',
  authMiddleware,
  async (req, res) => {
    // 1. Find students where:
    //    - school = req.user.school
    //    - role = 'student'
    // 2. Sort by points
    // 3. Return leaderboard
  }
);

// ============================================
// SCHOOL ROUTES
// ============================================

/**
 * Get school details
 * GET /api/schools/:schoolId
 */
router.get('/:schoolId',
  authMiddleware,
  checkSchoolAccess, // Can only view own school
  async (req, res) => {
    // 1. Find school by ID
    // 2. Return school details
  }
);

/**
 * List all schools (for registration dropdown)
 * GET /api/schools
 */
router.get('/', async (req, res) => {
  // 1. Find all active schools
  // 2. Return list with id, name, type
  // Public route (no auth needed)
});

// ============================================
// MIDDLEWARE USAGE EXAMPLES
// ============================================

// Example 1: Route accessible by all authenticated users
router.get('/profile', authMiddleware, async (req, res) => {
  // Any logged-in user can access
});

// Example 2: Route only for approved teachers
router.get('/teacher-only', 
  authMiddleware, 
  roleMiddleware(['teacher']),
  checkTeacherApproval,
  async (req, res) => {
    // Only approved teachers can access
  }
);

// Example 3: Route for admin managing their school
router.get('/admin-school-data',
  authMiddleware,
  roleMiddleware(['admin']),
  checkSchoolAccess,
  async (req, res) => {
    // Admin can only see their school's data
  }
);

// Example 4: Route for students and teachers
router.get('/school-resources',
  authMiddleware,
  roleMiddleware(['student', 'teacher']),
  async (req, res) => {
    // Both students and teachers can access
  }
);

module.exports = router;
