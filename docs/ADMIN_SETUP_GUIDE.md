# Admin (Headmaster) Setup Guide

## Understanding the Role

**Admin = Headmaster/Principal of a School/College**

- Each admin belongs to ONE school
- Admin approves teachers from THEIR school only
- Admin monitors students and teachers in THEIR school
- Multiple admins can exist for the same school

## Architecture

```
School/College
    ↓
Admin (Headmaster) ← YOU ARE HERE
    ↓
Teachers (need your approval)
    ↓
Students (auto-approved)
```

## Setup Steps

### Step 1: Seed Schools (Required)
```bash
cd backend
node seedSchools.js
```

This creates 10 Karnataka schools and 10 colleges.

### Step 2: Create Admin User

#### Option A: Run Script (Recommended)
```bash
cd backend
node createAdmin.js
```

This creates:
- **Name**: Headmaster
- **Email**: admin@ecoquest.com
- **Password**: admin123
- **School**: First school in database
- **Status**: Auto-approved

#### Option B: Register via Frontend
1. Go to login page → Click "Register"
2. Fill in:
   - Name: Your Name
   - Email: your@email.com
   - Password: your_password
   - Role: **Admin**
   - School: **Select your school** (IMPORTANT!)
3. Click Register
4. Login immediately (admins are auto-approved)

### Step 3: Login as Admin
1. Go to login page
2. Select role: **Admin**
3. Email: `admin@ecoquest.com`
4. Password: `admin123`
5. Click Login → Redirects to `/admin` dashboard

## Admin Responsibilities

### 1. Approve Teachers
- Teachers register with YOUR school
- They appear in "Pending Teachers" page
- You approve/reject them
- Only approved teachers can login

### 2. Monitor School Activity
- View all students in your school
- View all teachers in your school
- See school-wide statistics
- Check leaderboards

### 3. Manage Users
- View student progress
- Monitor teacher activity
- Generate reports

## How Teacher Approval Works

### Teacher Registration Flow:
```
1. Teacher registers → Selects YOUR school → Status: PENDING
2. Teacher tries to login → BLOCKED (HTTP 403)
3. You (admin) see teacher in "Pending Teachers"
4. You click "Approve"
5. Teacher can now login and access dashboard
```

### Important:
- You can ONLY approve teachers from YOUR school
- Teachers from other schools are invisible to you
- Each school's admin manages their own teachers

## Testing the System

### Test 1: Approve a Teacher
1. Register a teacher account:
   - Role: Teacher
   - School: **Same as your admin school**
   - Subject: Science
2. Try to login as teacher → Should see "Pending approval" error
3. Login as admin
4. Go to "Pending Teachers" page
5. See the teacher → Click "Approve"
6. Logout and login as teacher → Should work now!

### Test 2: Cross-School Isolation
1. Register teacher with School A
2. Login as admin from School B
3. Check "Pending Teachers" → Should NOT see School A teacher
4. Only School A admin can approve that teacher

## Troubleshooting

### Still getting "Invalid email or password"?
1. Check if user exists in database
2. Verify password is hashed correctly
3. Check backend console for errors
4. Verify MongoDB connection

### Admin needs to approve teachers?
Yes! Admin can:
1. Login to admin dashboard
2. Go to "Pending Teachers" page
3. Approve/reject teacher registrations

## User Roles Summary

| Role | School Required? | Approval Required? |
|------|-----------------|-------------------|
| Student | ✅ Yes | ❌ No (auto-approved) |
| Teacher | ✅ Yes | ✅ Yes (pending by default) |
| Admin | ❌ No | ❌ No (auto-approved) |


### Issue: "Invalid email or password"
**Cause**: Admin user doesn't exist or school not assigned
**Solution**: 
1. Run `node seedSchools.js` first
2. Then run `node createAdmin.js`
3. Verify admin has school assigned in database

### Issue: Can't see pending teachers
**Cause**: Teachers registered with different school
**Solution**: 
- Teachers must register with SAME school as admin
- Check teacher's school field in database
- Admin can only see teachers from their school

### Issue: Teacher still can't login after approval
**Cause**: approvalStatus not updated
**Solution**:
1. Check database: `db.users.findOne({ email: "teacher@email.com" })`
2. Verify `approvalStatus: "approved"`
3. If still "pending", manually update or re-approve

## Database Verification

### Check Admin User
```javascript
db.users.findOne({ 
  email: "admin@ecoquest.com",
  role: "admin" 
})
```

Should show:
```json
{
  "name": "Headmaster",
  "email": "admin@ecoquest.com",
  "role": "admin",
  "school": ObjectId("..."),
  "approvalStatus": "approved"
}
```

## User Roles Summary

| Role | School Required? | Approval Required? | Who Approves? |
|------|-----------------|-------------------|---------------|
| Admin | ✅ Yes | ❌ No (auto) | N/A |
| Teacher | ✅ Yes | ✅ Yes | Admin from same school |
| Student | ✅ Yes | ❌ No (auto) | N/A |

## Next Steps

1. ✅ Create admin account
2. ✅ Login as admin
3. ✅ Register teachers (they'll be pending)
4. ✅ Approve teachers from admin dashboard
5. ✅ Teachers can now login
6. ✅ Students register and auto-approved
7. ✅ Monitor school activity

Read `SCHOOL_ARCHITECTURE.md` for complete system overview.
