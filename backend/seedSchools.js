const mongoose = require('mongoose');
require('dotenv').config();

const School = require('./models/School');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecoquest';

const schools = [
  // ─── Bengaluru Urban ───────────────────────────────────────────
  { name: 'Government High School, Malleshwaram, Bengaluru', type: 'school', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560003' } },
  { name: 'Government High School, Jayanagar, Bengaluru', type: 'school', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560011' } },
  { name: 'Government High School, Rajajinagar, Bengaluru', type: 'school', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560010' } },
  { name: 'Kendriya Vidyalaya, Hebbal, Bengaluru', type: 'school', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560024' } },
  { name: 'Jawahar Navodaya Vidyalaya, Bengaluru Rural', type: 'school', address: { district: 'Bengaluru Rural', state: 'Karnataka', pincode: '560064' } },

  // ─── Mysuru ────────────────────────────────────────────────────
  { name: 'Government High School, Mysuru', type: 'school', address: { district: 'Mysuru', state: 'Karnataka', pincode: '570001' } },
  { name: 'Maharaja Government High School, Mysuru', type: 'school', address: { district: 'Mysuru', state: 'Karnataka', pincode: '570005' } },
  { name: 'Kendriya Vidyalaya, Mysuru', type: 'school', address: { district: 'Mysuru', state: 'Karnataka', pincode: '570011' } },

  // ─── Hubli-Dharwad ─────────────────────────────────────────────
  { name: 'Government High School, Hubli', type: 'school', address: { district: 'Dharwad', state: 'Karnataka', pincode: '580021' } },
  { name: 'Government High School, Dharwad', type: 'school', address: { district: 'Dharwad', state: 'Karnataka', pincode: '580001' } },
  { name: 'Kendriya Vidyalaya, Hubli', type: 'school', address: { district: 'Dharwad', state: 'Karnataka', pincode: '580020' } },

  // ─── Mangaluru ─────────────────────────────────────────────────
  { name: 'Government High School, Mangaluru', type: 'school', address: { district: 'Dakshina Kannada', state: 'Karnataka', pincode: '575001' } },
  { name: 'Kendriya Vidyalaya, Mangaluru', type: 'school', address: { district: 'Dakshina Kannada', state: 'Karnataka', pincode: '575003' } },

  // ─── Belagavi ──────────────────────────────────────────────────
  { name: 'Government High School, Belagavi', type: 'school', address: { district: 'Belagavi', state: 'Karnataka', pincode: '590001' } },
  { name: 'Kendriya Vidyalaya, Belagavi', type: 'school', address: { district: 'Belagavi', state: 'Karnataka', pincode: '590006' } },

  // ─── Kalaburagi ────────────────────────────────────────────────
  { name: 'Government High School, Kalaburagi', type: 'school', address: { district: 'Kalaburagi', state: 'Karnataka', pincode: '585101' } },
  { name: 'Kendriya Vidyalaya, Kalaburagi', type: 'school', address: { district: 'Kalaburagi', state: 'Karnataka', pincode: '585104' } },
  { name: 'Jawahar Navodaya Vidyalaya, Kalaburagi', type: 'school', address: { district: 'Kalaburagi', state: 'Karnataka', pincode: '585105' } },

  // ─── Ballari ───────────────────────────────────────────────────
  { name: 'Government High School, Ballari', type: 'school', address: { district: 'Ballari', state: 'Karnataka', pincode: '583101' } },
  { name: 'Kendriya Vidyalaya, Ballari', type: 'school', address: { district: 'Ballari', state: 'Karnataka', pincode: '583104' } },

  // ─── Shivamogga ────────────────────────────────────────────────
  { name: 'Government High School, Shivamogga', type: 'school', address: { district: 'Shivamogga', state: 'Karnataka', pincode: '577201' } },
  { name: 'Kendriya Vidyalaya, Shivamogga', type: 'school', address: { district: 'Shivamogga', state: 'Karnataka', pincode: '577204' } },

  // ─── Davanagere ────────────────────────────────────────────────
  { name: 'Government High School, Davanagere', type: 'school', address: { district: 'Davanagere', state: 'Karnataka', pincode: '577001' } },
  { name: 'Jawahar Navodaya Vidyalaya, Davanagere', type: 'school', address: { district: 'Davanagere', state: 'Karnataka', pincode: '577004' } },

  // ─── Tumkuru ───────────────────────────────────────────────────
  { name: 'Government High School, Tumkuru', type: 'school', address: { district: 'Tumkuru', state: 'Karnataka', pincode: '572101' } },
  { name: 'Kendriya Vidyalaya, Tumkuru', type: 'school', address: { district: 'Tumkuru', state: 'Karnataka', pincode: '572103' } },

  // ─── Udupi ─────────────────────────────────────────────────────
  { name: 'Government High School, Udupi', type: 'school', address: { district: 'Udupi', state: 'Karnataka', pincode: '576101' } },

  // ─── Hassan ────────────────────────────────────────────────────
  { name: 'Government High School, Hassan', type: 'school', address: { district: 'Hassan', state: 'Karnataka', pincode: '573201' } },

  // ─── Raichur ───────────────────────────────────────────────────
  { name: 'Government High School, Raichur', type: 'school', address: { district: 'Raichur', state: 'Karnataka', pincode: '584101' } },
  { name: 'Jawahar Navodaya Vidyalaya, Raichur', type: 'school', address: { district: 'Raichur', state: 'Karnataka', pincode: '584103' } },

  // ─── Bidar ─────────────────────────────────────────────────────
  { name: 'Government High School, Bidar', type: 'school', address: { district: 'Bidar', state: 'Karnataka', pincode: '585401' } },
  { name: 'Kendriya Vidyalaya, Bidar', type: 'school', address: { district: 'Bidar', state: 'Karnataka', pincode: '585403' } },

  // ─── Gadag ─────────────────────────────────────────────────────
  { name: 'Government High School, Gadag', type: 'school', address: { district: 'Gadag', state: 'Karnataka', pincode: '582101' } },

  // ─── Haveri ────────────────────────────────────────────────────
  { name: 'Government High School, Haveri', type: 'school', address: { district: 'Haveri', state: 'Karnataka', pincode: '581110' } },

  // ─── Koppal ────────────────────────────────────────────────────
  { name: 'Government High School, Koppal', type: 'school', address: { district: 'Koppal', state: 'Karnataka', pincode: '583231' } },

  // ─── Yadgir ────────────────────────────────────────────────────
  { name: 'Government High School, Yadgir', type: 'school', address: { district: 'Yadgir', state: 'Karnataka', pincode: '585202' } },

  // ─── Kodagu ────────────────────────────────────────────────────
  { name: 'Government High School, Madikeri', type: 'school', address: { district: 'Kodagu', state: 'Karnataka', pincode: '571201' } },

  // ─── Chitradurga ───────────────────────────────────────────────
  { name: 'Government High School, Chitradurga', type: 'school', address: { district: 'Chitradurga', state: 'Karnataka', pincode: '577501' } },

  // ─── Chikkamagaluru ────────────────────────────────────────────
  { name: 'Government High School, Chikkamagaluru', type: 'school', address: { district: 'Chikkamagaluru', state: 'Karnataka', pincode: '577101' } },

  // ─── Mandya ────────────────────────────────────────────────────
  { name: 'Government High School, Mandya', type: 'school', address: { district: 'Mandya', state: 'Karnataka', pincode: '571401' } },

  // ─── Chamarajanagar ────────────────────────────────────────────
  { name: 'Government High School, Chamarajanagar', type: 'school', address: { district: 'Chamarajanagar', state: 'Karnataka', pincode: '571313' } },

  // ─── Ramanagara ────────────────────────────────────────────────
  { name: 'Government High School, Ramanagara', type: 'school', address: { district: 'Ramanagara', state: 'Karnataka', pincode: '562159' } },

  // ─── Chikkaballapura ───────────────────────────────────────────
  { name: 'Government High School, Chikkaballapura', type: 'school', address: { district: 'Chikkaballapura', state: 'Karnataka', pincode: '562101' } },

  // ─── Bagalkot ──────────────────────────────────────────────────
  { name: 'Government High School, Bagalkot', type: 'school', address: { district: 'Bagalkot', state: 'Karnataka', pincode: '587101' } },

  // ─── Vijayapura ────────────────────────────────────────────────
  { name: 'Government High School, Vijayapura', type: 'school', address: { district: 'Vijayapura', state: 'Karnataka', pincode: '586101' } },

  // ─── Uttara Kannada ────────────────────────────────────────────
  { name: 'Government High School, Karwar', type: 'school', address: { district: 'Uttara Kannada', state: 'Karnataka', pincode: '581301' } },
  { name: 'Government High School, Sirsi', type: 'school', address: { district: 'Uttara Kannada', state: 'Karnataka', pincode: '581401' } },

  // ═══════════════════════════════════════════════════════════════
  // PU COLLEGES (for Grades 11-12)
  // ═══════════════════════════════════════════════════════════════

  // ─── Bengaluru ─────────────────────────────────────────────────
  { name: 'Government PU College, Malleshwaram, Bengaluru', type: 'college', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560003' } },
  { name: 'Government PU College, Jayanagar, Bengaluru', type: 'college', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560011' } },
  { name: 'Government PU College, Rajajinagar, Bengaluru', type: 'college', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560010' } },
  { name: 'Government PU College, Basavanagudi, Bengaluru', type: 'college', address: { district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560004' } },

  // ─── Mysuru ────────────────────────────────────────────────────
  { name: 'Government PU College, Mysuru', type: 'college', address: { district: 'Mysuru', state: 'Karnataka', pincode: '570001' } },
  { name: 'Maharaja PU College, Mysuru', type: 'college', address: { district: 'Mysuru', state: 'Karnataka', pincode: '570005' } },

  // ─── Hubli-Dharwad ─────────────────────────────────────────────
  { name: 'Government PU College, Hubli', type: 'college', address: { district: 'Dharwad', state: 'Karnataka', pincode: '580021' } },
  { name: 'Government PU College, Dharwad', type: 'college', address: { district: 'Dharwad', state: 'Karnataka', pincode: '580001' } },

  // ─── Mangaluru ─────────────────────────────────────────────────
  { name: 'Government PU College, Mangaluru', type: 'college', address: { district: 'Dakshina Kannada', state: 'Karnataka', pincode: '575001' } },

  // ─── Belagavi ──────────────────────────────────────────────────
  { name: 'Government PU College, Belagavi', type: 'college', address: { district: 'Belagavi', state: 'Karnataka', pincode: '590001' } },

  // ─── Kalaburagi ────────────────────────────────────────────────
  { name: 'Government PU College, Kalaburagi', type: 'college', address: { district: 'Kalaburagi', state: 'Karnataka', pincode: '585101' } },

  // ─── Ballari ───────────────────────────────────────────────────
  { name: 'Government PU College, Ballari', type: 'college', address: { district: 'Ballari', state: 'Karnataka', pincode: '583101' } },

  // ─── Shivamogga ────────────────────────────────────────────────
  { name: 'Government PU College, Shivamogga', type: 'college', address: { district: 'Shivamogga', state: 'Karnataka', pincode: '577201' } },

  // ─── Davanagere ────────────────────────────────────────────────
  { name: 'Government PU College, Davanagere', type: 'college', address: { district: 'Davanagere', state: 'Karnataka', pincode: '577001' } },

  // ─── Tumkuru ───────────────────────────────────────────────────
  { name: 'Government PU College, Tumkuru', type: 'college', address: { district: 'Tumkuru', state: 'Karnataka', pincode: '572101' } },

  // ─── Udupi ─────────────────────────────────────────────────────
  { name: 'Government PU College, Udupi', type: 'college', address: { district: 'Udupi', state: 'Karnataka', pincode: '576101' } },

  // ─── Hassan ────────────────────────────────────────────────────
  { name: 'Government PU College, Hassan', type: 'college', address: { district: 'Hassan', state: 'Karnataka', pincode: '573201' } },

  // ─── Raichur ───────────────────────────────────────────────────
  { name: 'Government PU College, Raichur', type: 'college', address: { district: 'Raichur', state: 'Karnataka', pincode: '584101' } },

  // ─── Bidar ─────────────────────────────────────────────────────
  { name: 'Government PU College, Bidar', type: 'college', address: { district: 'Bidar', state: 'Karnataka', pincode: '585401' } },

  // ─── Gadag ─────────────────────────────────────────────────────
  { name: 'Government PU College, Gadag', type: 'college', address: { district: 'Gadag', state: 'Karnataka', pincode: '582101' } },

  // ─── Haveri ────────────────────────────────────────────────────
  { name: 'Government PU College, Haveri', type: 'college', address: { district: 'Haveri', state: 'Karnataka', pincode: '581110' } },

  // ─── Koppal ────────────────────────────────────────────────────
  { name: 'Government PU College, Koppal', type: 'college', address: { district: 'Koppal', state: 'Karnataka', pincode: '583231' } },

  // ─── Yadgir ────────────────────────────────────────────────────
  { name: 'Government PU College, Yadgir', type: 'college', address: { district: 'Yadgir', state: 'Karnataka', pincode: '585202' } },

  // ─── Kodagu ────────────────────────────────────────────────────
  { name: 'Government PU College, Madikeri', type: 'college', address: { district: 'Kodagu', state: 'Karnataka', pincode: '571201' } },

  // ─── Chitradurga ───────────────────────────────────────────────
  { name: 'Government PU College, Chitradurga', type: 'college', address: { district: 'Chitradurga', state: 'Karnataka', pincode: '577501' } },

  // ─── Chikkamagaluru ────────────────────────────────────────────
  { name: 'Government PU College, Chikkamagaluru', type: 'college', address: { district: 'Chikkamagaluru', state: 'Karnataka', pincode: '577101' } },

  // ─── Mandya ────────────────────────────────────────────────────
  { name: 'Government PU College, Mandya', type: 'college', address: { district: 'Mandya', state: 'Karnataka', pincode: '571401' } },

  // ─── Chamarajanagar ────────────────────────────────────────────
  { name: 'Government PU College, Chamarajanagar', type: 'college', address: { district: 'Chamarajanagar', state: 'Karnataka', pincode: '571313' } },

  // ─── Ramanagara ────────────────────────────────────────────────
  { name: 'Government PU College, Ramanagara', type: 'college', address: { district: 'Ramanagara', state: 'Karnataka', pincode: '562159' } },

  // ─── Chikkaballapura ───────────────────────────────────────────
  { name: 'Government PU College, Chikkaballapura', type: 'college', address: { district: 'Chikkaballapura', state: 'Karnataka', pincode: '562101' } },

  // ─── Bagalkot ──────────────────────────────────────────────────
  { name: 'Government PU College, Bagalkot', type: 'college', address: { district: 'Bagalkot', state: 'Karnataka', pincode: '587101' } },

  // ─── Vijayapura ────────────────────────────────────────────────
  { name: 'Government PU College, Vijayapura', type: 'college', address: { district: 'Vijayapura', state: 'Karnataka', pincode: '586101' } },

  // ─── Uttara Kannada ────────────────────────────────────────────
  { name: 'Government PU College, Karwar', type: 'college', address: { district: 'Uttara Kannada', state: 'Karnataka', pincode: '581301' } },
];

async function seedSchools() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing schools
    await School.deleteMany({});
    console.log('🗑  Cleared existing schools');

    // Insert schools
    const created = await School.insertMany(schools);
    const schoolCount = created.filter(s => s.type === 'school').length;
    const collegeCount = created.filter(s => s.type === 'college').length;

    console.log(`\n🏫 Created ${schoolCount} schools`);
    console.log(`🎓 Created ${collegeCount} colleges`);
    console.log(`📊 Total: ${created.length} institutions across Karnataka\n`);

    // Group by district
    const byDistrict = {};
    created.forEach(s => {
      const d = s.address.district;
      if (!byDistrict[d]) byDistrict[d] = [];
      byDistrict[d].push(s);
    });

    Object.entries(byDistrict).sort().forEach(([district, items]) => {
      console.log(`  📍 ${district}: ${items.length} institutions`);
    });

    await mongoose.disconnect();
    console.log('\n✅ Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
}

seedSchools();
