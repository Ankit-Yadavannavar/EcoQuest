const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

const seedStudents = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    const bcrypt = require('bcryptjs');
    const User = mongoose.model('User', new mongoose.Schema({}, {strict:false}));
    const hash = await bcrypt.hash('password123', 10);
    
    // Look up an admin school dynamically
    const admin = await User.findOne({ role: 'admin' });
    const schoolId = admin ? admin.school : new mongoose.Types.ObjectId();

    for(let i=5; i<=12; i++){
      await User.findOneAndUpdate(
        { email: `student${i}@ecoquest.com` },
        {
          name: `Grade ${i} Student`,
          email: `student${i}@ecoquest.com`,
          password: hash,
          role: 'student',
          grade: i,
          school: schoolId,
          approvalStatus: 'approved',
          points: 0,
          level: 1
        },
        { upsert: true }
      );
    }
    console.log('8 Students for testing generated!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
seedStudents();
