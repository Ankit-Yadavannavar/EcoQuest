const User = require('../models/User');

/**
 * Get teacher's students (same school)
 * GET /api/teacher/students
 */
exports.getTeacherStudents = async (req, res) => {
  try {
    const filter = { role: 'student' };

    // Filter by teacher's school
    if (req.user.school) {
      filter.school = req.user.school;
    }
    
    // Filter by assigned grades
    if (req.user.assignedGrades && req.user.assignedGrades.length > 0) {
      filter.grade = { $in: req.user.assignedGrades };
    } else {
      return res.status(200).json({ success: true, count: 0, data: [] });
    }

    const students = await User.find(filter)
      .select('name email grade points badges level gamesCompleted')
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
 * Get pending students for the teacher's assigned grades
 * GET /api/teacher/pending-students
 */
exports.getPendingStudents = async (req, res) => {
  try {
    const filter = { role: 'student', approvalStatus: 'pending' };

    if (req.user.school) {
        filter.school = req.user.school;
    }
    if (req.user.assignedGrades && req.user.assignedGrades.length > 0) {
        filter.grade = { $in: req.user.assignedGrades };
    } else {
        return res.status(200).json({ success: true, count: 0, data: [] });
    }

    const students = await User.find(filter)
      .select('name email grade section createdAt')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Approve a student
 * PUT /api/teacher/approve-student/:studentId
 */
exports.approveStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId);
    if (!student || student.role !== 'student') {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    
    // Verify school match
    if (req.user.school && student.school && req.user.school.toString() !== student.school.toString()) {
      return res.status(403).json({ success: false, message: 'Student belongs to a different school' });
    }
    
    // Verify grade match
    if (!req.user.assignedGrades || !req.user.assignedGrades.includes(student.grade)) {
      return res.status(403).json({ success: false, message: 'Student is not in your assigned grades' });
    }

    student.approvalStatus = 'approved';
    student.approvedBy = req.user._id;
    student.approvedAt = new Date();
    await student.save();

    res.status(200).json({ success: true, message: `${student.name} approved.`, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Reject a student
 * PUT /api/teacher/reject-student/:studentId
 */
exports.rejectStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.studentId);
    if (!student || student.role !== 'student') {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Verify school and grade match
    if (req.user.school && student.school && req.user.school.toString() !== student.school.toString()) {
      return res.status(403).json({ success: false, message: 'Student belongs to a different school' });
    }
    if (!req.user.assignedGrades || !req.user.assignedGrades.includes(student.grade)) {
      return res.status(403).json({ success: false, message: 'Student is not in your assigned grades' });
    }

    student.approvalStatus = 'rejected';
    student.rejectionReason = req.body.reason || 'No reason provided';
    await student.save();

    res.status(200).json({ success: true, message: `${student.name} rejected.`, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
