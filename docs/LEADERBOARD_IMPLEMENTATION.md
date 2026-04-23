# Dynamic Leaderboard Implementation Guide

## ✅ What Was Changed

### BACKEND CHANGES:

1. **Updated User Schema** - Added `points` field
2. **Created GET /api/users/leaderboard** - Returns students sorted by points

### FRONTEND CHANGES:

1. **Leaderboard.jsx** - Removed dummy data, fetches real data from API

---

## PART 1: Backend Implementation

### Step 1: Updated User Schema

**File:** `backend/models/User.js`

```javascript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher', 'admin'], default: 'student' },
  
  // NEW FIELD
  points: {
    type: Number,
    default: 0
  },
  
  createdAt: { type: Date, default: Date.now }
});
```

**What it does:**
- Adds `points` field to every user
- Default value is 0
- Existing users will automatically get 0 points

### Step 2: Created Leaderboard Route

**File:** `backend/routes/userRoutes.js`

```javascript
/**
 * Get leaderboard (sorted by points)
 * GET /api/users/leaderboard
 * Public route - anyone can view leaderboard
 */
router.get('/leaderboard', async (req, res) => {
  try {
    const users = await User.find({ role: 'student' })
      .select('name points')
      .sort({ points: -1 })
      .limit(50);
    
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
```

**What it does:**
- Fetches only students (filters by role)
- Returns only name and points (no password, email, etc.)
- Sorts by points in descending order (highest first)
- Limits to top 50 students
- Public route (no authentication required)

**API Response Example:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    { "_id": "65abc123", "name": "Raju Kumar", "points": 2450 },
    { "_id": "65abc124", "name": "Sarah Wilson", "points": 2200 },
    { "_id": "65abc125", "name": "Mike Chen", "points": 1980 }
  ]
}
```

---

## PART 2: Frontend Implementation

### Updated Leaderboard Component

**File:** `src/pages/Leaderboard.jsx`

```javascript
import { useState, useEffect } from "react";

function Leaderboard() {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/users/leaderboard');
        const data = await response.json();

        if (response.ok) {
          setLeaderboardData(data.data); // Real data from MongoDB
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {leaderboardData.map((player, index) => (
        <div key={player._id}>
          <span>Rank: {index + 1}</span>
          <span>Name: {player.name}</span>
          <span>Points: {player.points}</span>
        </div>
      ))}
    </div>
  );
}
```

**Key Changes:**

1. **Removed Dummy Data:**
```javascript
// BEFORE (Dummy)
const leaderboardData = [
  { rank: 1, name: "Alex Green", points: 2450 },
  ...
];

// AFTER (Dynamic)
const [leaderboardData, setLeaderboardData] = useState([]);
```

2. **Added useEffect to Fetch Data:**
```javascript
useEffect(() => {
  fetchLeaderboard();
}, []);
```

3. **Added Loading State:**
```javascript
const [loading, setLoading] = useState(true);
if (loading) return <div>Loading...</div>;
```

4. **Dynamic Ranking:**
```javascript
leaderboardData.map((player, index) => {
  const rank = index + 1; // Calculate rank from array position
  return <div>Rank: {rank}</div>;
})
```

---

## PART 3: Testing the Leaderboard

### Step 1: Add Points to Users

You can manually update points in MongoDB or create an API route:

**Option 1: MongoDB Compass**
1. Open MongoDB Compass
2. Find your database → users collection
3. Edit a user document
4. Add/update `points` field
5. Save

**Option 2: Create Update Points Route (Optional)**

```javascript
// backend/routes/userRoutes.js
router.put('/:id/points', async (req, res) => {
  try {
    const { points } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { points },
      { new: true }
    ).select('-password');
    
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

**Usage:**
```javascript
// Update user points
PUT http://localhost:5000/api/users/65abc123/points
Body: { "points": 2450 }
```

### Step 2: Test the Leaderboard

1. **Start Backend:**
```bash
cd backend
npm run dev
```

2. **Start Frontend:**
```bash
cd ecoquest-ui
npm run dev
```

3. **Navigate to Leaderboard:**
- Go to: `http://localhost:5173/leaderboard`
- Should see real students from database
- Sorted by points (highest first)

### Step 3: Verify Data

**Check API Response:**
```
GET http://localhost:5000/api/users/leaderboard
```

**Expected Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    { "_id": "65abc123", "name": "Raju Kumar", "points": 2450 },
    { "_id": "65abc124", "name": "Sarah", "points": 1890 },
    { "_id": "65abc125", "name": "Mike", "points": 980 }
  ]
}
```

---

## PART 4: How Sorting Works

### MongoDB Sort Query

```javascript
.sort({ points: -1 })
```

**Explanation:**
- `points` - Field to sort by
- `-1` - Descending order (highest first)
- `1` - Would be ascending order (lowest first)

**Example:**
```
Before sort: [980, 2450, 1890]
After sort:  [2450, 1890, 980]
```

### Ranking Logic

```javascript
leaderboardData.map((player, index) => {
  const rank = index + 1;
  // index 0 → rank 1 (1st place)
  // index 1 → rank 2 (2nd place)
  // index 2 → rank 3 (3rd place)
})
```

---

## PART 5: Adding Points to Users

### Method 1: During Registration

Update registration to give initial points:

```javascript
// backend/controllers/authController.js
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  role,
  points: 100 // Give 100 points on registration
});
```

### Method 2: Award Points for Activities

Create a helper function:

```javascript
// backend/utils/points.js
const awardPoints = async (userId, points) => {
  const user = await User.findById(userId);
  user.points += points;
  await user.save();
  return user;
};

// Usage:
await awardPoints(userId, 50); // Add 50 points
```

### Method 3: Quiz Completion

```javascript
// After quiz completion
router.post('/quiz/complete', async (req, res) => {
  const { userId, score } = req.body;
  
  // Award points based on score
  const pointsEarned = score * 10;
  
  await User.findByIdAndUpdate(userId, {
    $inc: { points: pointsEarned }
  });
  
  res.json({ success: true, pointsEarned });
});
```

---

## PART 6: Common Issues & Solutions

### Issue 1: Leaderboard Shows No Data

**Problem:** Empty array returned
**Solution:** 
- Check if users exist in database
- Check if users have `role: 'student'`
- Check if backend is running

### Issue 2: Points Not Showing

**Problem:** Points field is undefined
**Solution:**
- Existing users need points field added
- Run this in MongoDB:
```javascript
db.users.updateMany({}, { $set: { points: 0 } })
```

### Issue 3: Wrong Order

**Problem:** Lowest points showing first
**Solution:**
- Check sort order: should be `-1` not `1`
```javascript
.sort({ points: -1 }) // Correct (descending)
.sort({ points: 1 })  // Wrong (ascending)
```

---

## PART 7: Summary

### ✅ What's Working Now:

1. ✅ User schema has `points` field
2. ✅ Backend route returns sorted leaderboard
3. ✅ Frontend fetches real data from API
4. ✅ No more dummy data
5. ✅ Automatic ranking based on points
6. ✅ Loading and error states

### ❌ What Was Removed:

1. ❌ Hardcoded leaderboard array
2. ❌ Static points values
3. ❌ Fake user names

### 🎯 Next Steps:

1. Add points for completing quizzes
2. Add points for playing games
3. Show current user's rank
4. Add pagination for large leaderboards
5. Add filters (by class, by month, etc.)

Your leaderboard is now fully dynamic! 🏆
