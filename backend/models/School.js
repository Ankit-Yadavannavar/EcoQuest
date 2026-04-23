const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide school name'],
    trim: true
  },
  type: {
    type: String,
    enum: ['school', 'college'],
    required: true
  },
  address: {
    district: String,
    state: { type: String, default: 'Karnataka' },
    pincode: String
  },
  contactEmail: {
    type: String,
    trim: true,
    lowercase: true
  },
  contactPhone: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('School', schoolSchema);
