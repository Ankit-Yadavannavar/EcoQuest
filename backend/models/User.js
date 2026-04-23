const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 4,
    select: false
  },
  role: {
    type: String,
    enum: ['student', 'teacher', 'admin', 'superadmin'],
    default: 'student'
  },
  grade: {
    type: Number,
    min: 5,
    max: 12
  },
  section: {
    type: String,
    enum: ['A', 'B', 'C', 'D', ''],
    default: ''
  },
  school: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'School'
  },
  subject: {
    type: String,
    trim: true
  },
  assignedGrades: [{
    type: Number,
    min: 5,
    max: 12
  }],
  assignedTeacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  points: {
    type: Number,
    default: 0
  },
  badges: [{
    type: String
  }],
  level: {
    type: Number,
    default: 1
  },
  gamesCompleted: {
    type: Number,
    default: 0
  },
  approvalStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvedAt: {
    type: Date
  },
  rejectionReason: {
    type: String
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with stored hash
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
