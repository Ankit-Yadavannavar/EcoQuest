const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'ecoquest_super_secret_jwt_key_2024',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

/**
 * Register a new user
 * POST /api/auth/register
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, grade, school, subject, section } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password'
      });
    }

    // Prevent superadmin registration via API
    if (role === 'superadmin') {
      return res.status(403).json({
        success: false,
        message: 'Super Admin accounts cannot be created through registration'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Build user data
    const userData = { name, email, password, role: role || 'student' };

    if (grade) userData.grade = parseInt(grade);
    if (school) userData.school = school;
    if (subject) userData.subject = subject;
    if (section) userData.section = section;

    // ALL roles start as pending — approved by the level above
    // Students & Teachers → approved by Admin (Principal)
    // Admin (Principal) → approved by Super Admin (Platform Owner)
    userData.approvalStatus = 'pending';

    // Create user
    const user = await User.create(userData);

    // Return pending status — no token until approved
    return res.status(201).json({
      success: true,
      message: role === 'admin'
        ? 'Registration successful! Your account is pending approval by the platform owner.'
        : 'Registration successful! Your account is pending approval by the school admin.',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        grade: user.grade,
        school: user.school,
        approvalStatus: user.approvalStatus,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find user with password field included
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check approval status for all non-superadmin roles
    if (user.role !== 'superadmin') {
      if (user.approvalStatus === 'pending') {
        return res.status(403).json({
          success: false,
          message: user.role === 'admin'
            ? 'Your admin account is pending approval by the platform owner.'
            : 'Your account is pending approval by the school admin.',
          approvalStatus: 'pending'
        });
      }
      if (user.approvalStatus === 'rejected') {
        return res.status(403).json({
          success: false,
          message: 'Your account has been rejected.',
          approvalStatus: 'rejected',
          reason: user.rejectionReason
        });
      }
    }

    // Generate token
    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        grade: user.grade,
        section: user.section,
        school: user.school,
        assignedTeacher: user.assignedTeacher,
        points: user.points,
        badges: user.badges,
        level: user.level,
        gamesCompleted: user.gamesCompleted
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * Get current logged-in user
 * GET /api/auth/me
 */
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('school', 'name type address')
      .populate('assignedTeacher', 'name email subject');

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
