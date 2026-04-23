const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecoquest';

async function createSuperAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if superadmin already exists
    const existing = await User.findOne({ role: 'superadmin' });
    if (existing) {
      console.log(`⚠️  Super Admin already exists: ${existing.email}`);
      await mongoose.disconnect();
      process.exit(0);
    }

    // Create super admin (platform owner)
    const superAdmin = await User.create({
      name: 'EcoQuest Platform Owner',
      email: 'superadmin@ecoquest.in',
      password: 'superadmin123',
      role: 'superadmin',
      approvalStatus: 'approved'
    });

    console.log('\n🔷 Super Admin Created Successfully!');
    console.log('─────────────────────────────────────');
    console.log(`   Name:     ${superAdmin.name}`);
    console.log(`   Email:    ${superAdmin.email}`);
    console.log(`   Password: superadmin123`);
    console.log(`   Role:     ${superAdmin.role}`);
    console.log('─────────────────────────────────────');
    console.log('\n💡 Use these credentials to login as the Platform Owner.');
    console.log('   The Super Admin can approve school Principals (Admins).');
    console.log('\n⚠️  CHANGE THE PASSWORD after first login!\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

createSuperAdmin();
