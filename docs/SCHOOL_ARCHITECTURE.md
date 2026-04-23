# EcoQuest School-Based Architecture

## 🏫 System Overview

EcoQuest is a **school-based** educational platform where each school/college operates independently with its own admin (headmaster), teachers, and students.

## 👥 User Hierarchy

```
School/College
    ↓
Admin (Headmaster)
    ↓
Teachers (must be approved by admin)
    ↓
Students (auto-approved)
```

## 🎭 User Roles

### 1. Admin (Headmaster/Principal)
- **One per school** (can have multiple admins per school)
- **Belongs to ONE school**
- **Responsibilities**:
  - Approve/reject teacher registrations from their school
  - Monitor all teachers and students in their school
  - View school-wide statistics and leaderboards

### 2. Teacher
- **Belongs to ONE school**
- **Requires approval** from their school's admin
- **Cannot login** until approved
- **Responsibilities**:
  - Monitor student activity in their school
  - Create quizzes and assignments
  - View student progress

### 3. Student
- **Belongs to ONE school**
- **Auto-approved** (no approval needed)
- **Responsibilities**:
  - Play educational games
  - Complete quizzes
  - Earn points and badges
  - Compete in school leaderboard

## 🔐 Registration & Approval Flow

### Admin Registration
```
1. Admin registers → Selects school → Auto-approved
2. Admin can login immediately
3. Admin sees pending teachers from THEIR school only
```

### Teacher Registration
```
1. Teacher registers → Selects school → Status: PENDING
2. Teacher tries to login → HTTP 403 (blocked)
3. Admin from SAME school approves teacher
4. Teacher can now login and access dashboard
```

### Student Registration
```
1. Student registers → Selects school → Auto-approved
2. Student can login immediately
3. Student appears in their school's leaderboard
```

## 🏗️ Database Structure

### User Model
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: 'student' | 'teacher' | 'admin',
  school: ObjectId (ref: School) // REQUIRED for ALL users
  grade: Number (5-12, only for students),
  approvalStatus: 'pending' | 'approved' | 'rejected',
  approvedBy: ObjectId (ref: User),
  subject: String (only for teachers)
}
```

### School Model
```javascript
{
  name: String,
  type: 'school' | 'college',
  address: Object,
  contactEmail: String,
  contactPhone: String,
  isActive: Boolean
}
```

## 🔒 Access Control Rules

### Admin Can:
- ✅ View pending teachers from THEIR school
- ✅ Approve/reject teachers from THEIR school
- ✅ View all students from THEIR school
- ✅ View all teachers from THEIR school
- ❌ Cannot approve teachers from OTHER schools

### Teacher Can:
- ✅ View students from THEIR school (after approval)
- ✅ Monitor student activity in THEIR school
- ❌ Cannot login if not approved
- ❌ Cannot view students from OTHER schools

### Student Can:
- ✅ View leaderboard from THEIR school only
- ✅ Play games and earn points
- ✅ See other students from THEIR school
- ❌ Cannot view students from OTHER schools

## 📊 Data Isolation

Each school's data is **completely isolated**:

| Feature | Scope |
|---------|-------|
| Leaderboard | School-specific |
| Teacher Approval | School-specific |
| Student List | School-specific |
| Admin Dashboard | School-specific |

## 🚀 Setup Instructions

### Step 1: Seed Schools
```bash
cd backend
node seedSchools.js
```
This creates 10 schools and 10 colleges in Karnataka.

### Step 2: Create Admin (Headmaster)
```bash
node createAdmin.js
```
This creates an admin for the first school:
- Email: `admin@ecoquest.com`
- Password: `admin123`

### Step 3: Register Users

#### Register Teacher:
1. Go to registration page
2. Select role: Teacher
3. Select school: (same as admin's school)
4. Submit → Status: PENDING

#### Admin Approves Teacher:
1. Admin logs in
2. Goes to "Pending Teachers" page
3. Sees teacher from THEIR school
4. Clicks "Approve"
5. Teacher can now login

#### Register Student:
1. Go to registration page
2. Select role: Student
3. Select grade: 5-12
4. Select school: (any school)
5. Submit → Auto-approved, can login immediately

## 🎯 Key Features

### 1. School-Based Leaderboard
- Students see only classmates from their school
- Ranked by points within school
- Shows grade, badges, and achievements

### 2. Teacher Approval System
- Admin sees only pending teachers from their school
- One-click approve/reject
- Teachers blocked until approved

### 3. Multi-School Support
- Multiple schools can use the platform
- Each school operates independently
- No data sharing between schools

## 🔍 API Endpoints

### Admin Endpoints
```
GET  /api/admin/pending-teachers     # Get pending teachers from admin's school
GET  /api/admin/teachers             # Get all teachers from admin's school
PUT  /api/admin/approve-teacher/:id  # Approve teacher (same school only)
PUT  /api/admin/reject-teacher/:id   # Reject teacher (same school only)
```

### School Endpoints
```
GET  /api/schools                    # Get all schools
GET  /api/schools?type=school        # Get schools (grades 5-10)
GET  /api/schools?type=college       # Get colleges (grades 11-12)
GET  /api/schools/:id/users          # Get all users in a school
```

### User Endpoints
```
GET  /api/users/leaderboard?schoolId=<id>  # School-specific leaderboard
GET  /api/users/:id/profile                # User profile with school info
```

## 🧪 Testing Scenarios

### Scenario 1: Admin Workflow
1. Admin registers with School A
2. Admin logs in
3. Admin sees dashboard for School A
4. Teacher registers with School A → Pending
5. Admin sees teacher in pending list
6. Admin approves teacher
7. Teacher can now login

### Scenario 2: Cross-School Isolation
1. Admin from School A logs in
2. Teacher registers with School B → Pending
3. Admin from School A does NOT see this teacher
4. Only Admin from School B can approve

### Scenario 3: Student Experience
1. Student registers with School A
2. Student logs in immediately (auto-approved)
3. Student plays games, earns points
4. Student views leaderboard → Sees only School A students
5. Student cannot see students from School B

## 📝 Important Notes

1. **Every user MUST belong to a school** (including admin)
2. **Admin = Headmaster** of that school
3. **Teachers need approval** from their school's admin
4. **Students are auto-approved** (no waiting)
5. **Data is isolated** by school (no cross-school access)
6. **One admin can manage** multiple teachers and unlimited students

## 🎓 Real-World Example

**Raichur Government High School**:
- Admin: Principal Ramesh (admin@raichur.edu)
- Teachers: 
  - Science Teacher Priya (pending approval)
  - Math Teacher Kumar (approved)
- Students: 150 students (grades 5-10)

**Bidar PU College**:
- Admin: Principal Lakshmi (admin@bidar.edu)
- Teachers:
  - Physics Teacher Suresh (approved)
  - Chemistry Teacher Anita (pending)
- Students: 200 students (grades 11-12)

These two schools operate **completely independently**. Principal Ramesh cannot see or approve teachers from Bidar PU College.

## ✅ Summary

EcoQuest is a **multi-tenant** platform where:
- Each school is a separate tenant
- Admin (headmaster) manages their school
- Teachers need admin approval
- Students are auto-approved
- All data is school-specific
- Complete isolation between schools
