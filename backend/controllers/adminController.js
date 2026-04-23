const User = require('../models/User');

/**
 * Get pending teachers from admin's school
 * GET /api/admin/pending-teachers
 */
exports.getPendingTeachers = async (req, res) => {
  try {
    const filter = {
      role: 'teacher',
      approvalStatus: 'pending'
    };

    // If admin has a school, filter by school
    if (req.user.school) {
      filter.school = req.user.school;
    }

    const teachers = await User.find(filter)
      .select('name email subject school createdAt')
      .populate('school', 'name type')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get pending students from admin's school
 * GET /api/admin/pending-students
 */
exports.getPendingStudents = async (req, res) => {
  try {
    const filter = {
      role: 'student',
      approvalStatus: 'pending'
    };

    if (req.user.school) {
      filter.school = req.user.school;
    }

    const students = await User.find(filter)
      .select('name email grade section school createdAt')
      .populate('school', 'name type')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get pending admins (for superadmin)
 * GET /api/admin/pending-admins
 */
exports.getPendingAdmins = async (req, res) => {
  try {
    // Only superadmin can see pending admins
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can view pending admins' });
    }

    const admins = await User.find({
      role: 'admin',
      approvalStatus: 'pending'
    })
      .select('name email school createdAt')
      .populate('school', 'name type address')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: admins.length,
      data: admins
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get all teachers from admin's school
 * GET /api/admin/teachers
 */
exports.getAllTeachers = async (req, res) => {
  try {
    const filter = { role: 'teacher' };

    if (req.user.school) {
      filter.school = req.user.school;
    }

    const teachers = await User.find(filter)
      .select('name email subject approvalStatus school createdAt')
      .populate('school', 'name type')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: teachers.length,
      data: teachers
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Approve a user (teacher, student, or admin)
 * PUT /api/admin/approve-user/:userId
 */
exports.approveUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Superadmin can approve admins
    if (user.role === 'admin' && req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can approve admins' });
    }

    // Admin can only approve teachers and students from their school
    if (req.user.role === 'admin') {
      if (user.role !== 'teacher' && user.role !== 'student') {
        return res.status(403).json({ success: false, message: 'Principals can only approve teachers and students' });
      }
      if (req.user.school && user.school &&
          req.user.school.toString() !== user.school.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You can only approve users from your school'
        });
      }
    }

    user.approvalStatus = 'approved';
    user.approvedBy = req.user._id;
    user.approvedAt = new Date();
    
    if (user.role === 'teacher' && req.body.assignedGrades) {
      user.assignedGrades = req.body.assignedGrades;
    }
    await user.save();

    res.status(200).json({
      success: true,
      message: `${user.name} has been approved`,
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Reject a user
 * PUT /api/admin/reject-user/:userId
 */
exports.rejectUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Superadmin can reject admins
    if (user.role === 'admin' && req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can reject admins' });
    }

    // Admin can only reject teachers and students from their school
    if (req.user.role === 'admin') {
      if (user.role !== 'teacher' && user.role !== 'student') {
        return res.status(403).json({ success: false, message: 'Principals can only reject teachers and students' });
      }
      if (req.user.school && user.school &&
          req.user.school.toString() !== user.school.toString()) {
        return res.status(403).json({
          success: false,
          message: 'You can only reject users from your school'
        });
      }
    }

    user.approvalStatus = 'rejected';
    user.rejectionReason = req.body.reason || 'No reason provided';
    await user.save();

    res.status(200).json({
      success: true,
      message: `${user.name} has been rejected`,
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Keep legacy endpoints working
exports.approveTeacher = async (req, res) => {
  req.params.userId = req.params.teacherId;
  return exports.approveUser(req, res);
};

exports.rejectTeacher = async (req, res) => {
  req.params.userId = req.params.teacherId;
  return exports.rejectUser(req, res);
};

/**
 * Assign student to teacher
 * PUT /api/admin/assign-student
 */
exports.assignStudentToTeacher = async (req, res) => {
  try {
    const { studentId, teacherId } = req.body;

    const student = await User.findById(studentId);
    const teacher = await User.findById(teacherId);

    if (!student || student.role !== 'student') {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    // Verify same school
    if (req.user.school) {
      if (student.school?.toString() !== req.user.school.toString() ||
          teacher.school?.toString() !== req.user.school.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Both student and teacher must belong to your school'
        });
      }
    }

    student.assignedTeacher = teacherId;
    await student.save();

    res.status(200).json({
      success: true,
      message: `${student.name} assigned to ${teacher.name}`,
      data: student
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Bulk assign students to teacher
 * PUT /api/admin/bulk-assign
 */
exports.bulkAssignStudents = async (req, res) => {
  try {
    const { studentIds, teacherId } = req.body;

    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    const result = await User.updateMany(
      { _id: { $in: studentIds }, role: 'student' },
      { $set: { assignedTeacher: teacherId } }
    );

    res.status(200).json({
      success: true,
      message: `${result.modifiedCount} students assigned to ${teacher.name}`,
      data: { modifiedCount: result.modifiedCount }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get unassigned students
 * GET /api/admin/unassigned-students
 */
exports.getUnassignedStudents = async (req, res) => {
  try {
    const filter = {
      role: 'student',
      approvalStatus: 'approved',
      $or: [
        { assignedTeacher: null },
        { assignedTeacher: { $exists: false } }
      ]
    };

    if (req.user.school) {
      filter.school = req.user.school;
    }

    const students = await User.find(filter)
      .select('name email grade section points level')
      .sort({ grade: 1, name: 1 });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get all assignments grouped by teacher
 * GET /api/admin/assignments
 */
exports.getAssignments = async (req, res) => {
  try {
    const filter = { role: 'teacher', approvalStatus: 'approved' };
    if (req.user.school) {
      filter.school = req.user.school;
    }

    const teachers = await User.find(filter)
      .select('name email subject');

    const assignments = [];
    for (const teacher of teachers) {
      const students = await User.find({
        role: 'student',
        assignedTeacher: teacher._id,
        approvalStatus: 'approved'
      }).select('name email grade section points level');

      assignments.push({
        teacher: {
          _id: teacher._id,
          name: teacher.name,
          email: teacher.email,
          subject: teacher.subject
        },
        students,
        studentCount: students.length
      });
    }

    res.status(200).json({
      success: true,
      data: assignments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Remove student assignment
 * PUT /api/admin/remove-assignment/:studentId
 */
exports.removeAssignment = async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId);

    if (!student || student.role !== 'student') {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    student.assignedTeacher = undefined;
    await student.save();

    res.status(200).json({
      success: true,
      message: `Assignment removed for ${student.name}`,
      data: student
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Get school stats for admin dashboard
 * GET /api/admin/stats
 */
exports.getSchoolStats = async (req, res) => {
  try {
    const schoolFilter = req.user.school ? { school: req.user.school } : {};

    const totalStudents = await User.countDocuments({ ...schoolFilter, role: 'student', approvalStatus: 'approved' });
    const totalTeachers = await User.countDocuments({ ...schoolFilter, role: 'teacher', approvalStatus: 'approved' });
    const pendingStudents = await User.countDocuments({ ...schoolFilter, role: 'student', approvalStatus: 'pending' });
    const pendingTeachers = await User.countDocuments({ ...schoolFilter, role: 'teacher', approvalStatus: 'pending' });
    const assignedStudents = await User.countDocuments({ ...schoolFilter, role: 'student', approvalStatus: 'approved', assignedTeacher: { $ne: null } });
    const unassignedStudents = totalStudents - assignedStudents;
    
    let pendingAdmins = 0;
    let recentUsers = [];
    
    if (req.user.role === 'superadmin') {
      pendingAdmins = await User.countDocuments({ role: 'admin', approvalStatus: 'pending' });
      recentUsers = await User.find({})
        .select('name email role approvalStatus createdAt school')
        .populate('school', 'name')
        .sort({ createdAt: -1 })
        .limit(15);
    }

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        totalTeachers,
        pendingStudents,
        pendingTeachers,
        pendingAdmins,
        assignedStudents,
        unassignedStudents,
        recentUsers
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Superadmin ONLY: Get global platform analytics via aggregation
 * GET /api/admin/global-analytics
 */
exports.getGlobalAnalytics = async (req, res) => {
  try {
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner' });
    }

    const students = await User.find({ role: 'student' }).select('name grade points gamesCompleted badges');
    const teachers = await User.countDocuments({ role: 'teacher' });
    const admins = await User.countDocuments({ role: 'admin' });

    let totalPoints = 0;
    let totalGames = 0;
    let totalBadges = 0;
    let activeStudentsCount = 0;

    students.forEach(s => {
      totalPoints += (s.points || 0);
      totalGames += (s.gamesCompleted || 0);
      totalBadges += (s.badges?.length || 0);
      if (s.gamesCompleted > 0) activeStudentsCount++;
    });

    const topStudents = [...students]
      .sort((a, b) => (b.points || 0) - (a.points || 0))
      .slice(0, 5);

    res.status(200).json({
      success: true,
      data: {
        totalUsers: students.length + teachers + admins,
        totalStudents: students.length,
        totalTeachers: teachers,
        totalAdmins: admins,
        totalPoints,
        totalGames,
        totalBadges,
        activeStudents: activeStudentsCount,
        avgPoints: students.length > 0 ? Math.round(totalPoints / students.length) : 0,
        topStudents
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Superadmin ONLY: Get all registered schools
 * GET /api/admin/schools
 */
exports.getAllSchools = async (req, res) => {
  try {
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can view all schools' });
    }

    const School = require('../models/School');
    const schools = await School.find({}).sort({ createdAt: -1 });

    // Attach basic user stats for each school
    const schoolsWithStats = await Promise.all(
      schools.map(async (school) => {
        const studentCount = await User.countDocuments({ school: school._id, role: 'student', approvalStatus: 'approved' });
        const teacherCount = await User.countDocuments({ school: school._id, role: 'teacher', approvalStatus: 'approved' });
        const pendingCount = await User.countDocuments({ school: school._id, approvalStatus: 'pending' });
        
        // Find principal if exists
        const principal = await User.findOne({ school: school._id, role: 'admin', approvalStatus: 'approved' }).select('name email');

        return {
          ...school.toObject(),
          studentCount,
          teacherCount,
          pendingCount,
          principal,
          totalActivity: studentCount + teacherCount + pendingCount
        };
      })
    );

    // Sort schools to prioritize those with activity (users) at the top, then alphabetically by name.
    schoolsWithStats.sort((a, b) => {
      if (b.totalActivity !== a.totalActivity) {
        return b.totalActivity - a.totalActivity;
      }
      return a.name.localeCompare(b.name);
    });

    res.status(200).json({
      success: true,
      count: schoolsWithStats.length,
      data: schoolsWithStats
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Superadmin ONLY: Get all users for a specific school
 * GET /api/admin/schools/:id/users
 */
exports.getSchoolUsers = async (req, res) => {
  try {
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can view specific school users' });
    }

    const schoolId = req.params.id;
    
    const users = await User.find({ school: schoolId })
      .select('name email role subject grade approvalStatus points')
      .sort({ role: 1, name: 1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Superadmin ONLY: Create a new school
 * POST /api/admin/schools
 */
exports.createSchool = async (req, res) => {
  try {
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can create schools' });
    }

    const { name, district, type = 'school' } = req.body;
    
    if (!name) return res.status(400).json({ success: false, message: 'School name is required' });

    const School = require('../models/School');
    const newSchool = await School.create({
      name,
      type,
      address: {
        district: district || 'Unknown',
        state: 'Karnataka'
      }
    });

    res.status(201).json({
      success: true,
      message: 'School created successfully',
      data: newSchool
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Superadmin ONLY: Delete a school
 * DELETE /api/admin/schools/:id
 */
exports.deleteSchool = async (req, res) => {
  try {
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Only platform owner can delete schools' });
    }

    const School = require('../models/School');
    const school = await School.findByIdAndDelete(req.params.id);

    if (!school) {
        return res.status(404).json({ success: false, message: 'School not found' });
    }

    // Optionally: cascade delete or unassign school from users? 
    // For safety, we will just delete the school record itself.
    
    res.status(200).json({
      success: true,
      message: 'School deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
