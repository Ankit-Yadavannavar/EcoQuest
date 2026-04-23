# ProtectedRoute Component Guide

## ✅ What Was Created

**ProtectedRoute.jsx** - A component that:
1. Checks if user has a token in localStorage
2. If token exists → allows access to the page
3. If no token → redirects to /login

## 📝 How It Works

### Simple Explanation:
```
User tries to access /student-home
  ↓
ProtectedRoute checks: "Do you have a token?"
  ↓
YES → Show the page ✅
NO → Redirect to /login ❌
```

### Code Breakdown:

```javascript
function ProtectedRoute({ children }) {
  // Check if token exists in localStorage
  const token = localStorage.getItem('token');

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists, show the protected page
  return children;
}
```

**children** = The page you want to protect (e.g., StudentDashboard)

## 🎯 Usage in App.jsx

### Before (Unprotected):
```javascript
<Route path="/student" element={<StudentDashboard />} />
```
Anyone can access this route, even without logging in ❌

### After (Protected):
```javascript
<Route path="/student" element={
  <ProtectedRoute>
    <StudentDashboard />
  </ProtectedRoute>
} />
```
Only logged-in users can access this route ✅

## 📂 Route Categories

### Public Routes (No Protection):
```javascript
<Route path="/" element={<Landing />} />
<Route path="/login" element={<Login />} />
```
Anyone can access these pages

### Protected Routes (Require Login):
```javascript
// Student Routes
<Route path="/student-home" element={<ProtectedRoute><StudentHome /></ProtectedRoute>} />
<Route path="/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
<Route path="/games" element={<ProtectedRoute><Games /></ProtectedRoute>} />

// Teacher Routes
<Route path="/teacher" element={<ProtectedRoute><TeacherDashboard /></ProtectedRoute>} />
<Route path="/create-quiz" element={<ProtectedRoute><CreateQuiz /></ProtectedRoute>} />

// Admin Routes
<Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
<Route path="/users" element={<ProtectedRoute><Users /></ProtectedRoute>} />
```

## 🧪 Testing the Protection

### Test 1: Access Without Login
1. Open browser in incognito mode (or clear localStorage)
2. Try to access: `http://localhost:5173/student`
3. Result: Automatically redirected to `/login` ✅

### Test 2: Access After Login
1. Login with valid credentials
2. Token is stored in localStorage
3. Try to access: `http://localhost:5173/student`
4. Result: Page loads successfully ✅

### Test 3: Logout and Try Again
1. Clear localStorage: `localStorage.clear()`
2. Try to access: `http://localhost:5173/student`
3. Result: Redirected to `/login` ✅

## 🔍 How to Check Token in Browser

**Open DevTools (F12):**
1. Go to Application tab (Chrome) or Storage tab (Firefox)
2. Click Local Storage → http://localhost:5173
3. Look for `token` key
4. If token exists → can access protected routes
5. If no token → will be redirected to login

## 🎨 Visual Flow Diagram

```
User → Protected Route → ProtectedRoute Component
                              ↓
                         Check Token?
                         /          \
                       YES          NO
                        ↓            ↓
                   Show Page    Redirect to /login
```

## 💡 Key Concepts

### 1. Higher-Order Component (HOC)
ProtectedRoute wraps other components to add authentication logic.

### 2. Children Prop
```javascript
<ProtectedRoute>
  <StudentDashboard />  ← This is "children"
</ProtectedRoute>
```

### 3. Navigate Component
```javascript
<Navigate to="/login" replace />
```
- `to="/login"` → Where to redirect
- `replace` → Replace current history entry (can't go back)

## 🚨 Common Issues & Solutions

### Issue 1: Still Redirecting After Login
**Problem:** Token not stored properly
**Solution:** Check if login is storing token:
```javascript
localStorage.setItem('token', data.token);
```

### Issue 2: Can Access Without Login
**Problem:** Route not wrapped with ProtectedRoute
**Solution:** Make sure route is wrapped:
```javascript
<Route path="/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
```

### Issue 3: Infinite Redirect Loop
**Problem:** Login page is also protected
**Solution:** Login should NOT be wrapped with ProtectedRoute:
```javascript
<Route path="/login" element={<Login />} /> ✅
<Route path="/login" element={<ProtectedRoute><Login /></ProtectedRoute>} /> ❌
```

## 🔓 Implementing Logout

To logout, clear the token and redirect:

```javascript
const handleLogout = () => {
  // Clear all stored data
  localStorage.clear();
  // Redirect to login
  navigate('/login');
};
```

Add this to your dashboard components.

## 🛡️ Security Notes

### What ProtectedRoute Does:
✅ Prevents unauthorized access to pages
✅ Redirects to login if no token
✅ Simple and beginner-friendly

### What ProtectedRoute Does NOT Do:
❌ Does not verify if token is valid
❌ Does not check if token is expired
❌ Does not verify user role

### Future Improvements:
1. Verify token with backend
2. Check token expiration
3. Add role-based protection
4. Show loading state while checking

## 🚀 Advanced: Role-Based Protection (Future)

You can extend ProtectedRoute to check roles:

```javascript
function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

// Usage:
<Route path="/admin" element={
  <ProtectedRoute allowedRoles={['admin']}>
    <AdminDashboard />
  </ProtectedRoute>
} />
```

## 📊 Route Protection Summary

| Route Type | Protected? | Requires Token? |
|------------|-----------|-----------------|
| Landing    | ❌ No     | ❌ No          |
| Login      | ❌ No     | ❌ No          |
| Student    | ✅ Yes    | ✅ Yes         |
| Teacher    | ✅ Yes    | ✅ Yes         |
| Admin      | ✅ Yes    | ✅ Yes         |

## 🎉 What You Achieved

1. ✅ Created ProtectedRoute component
2. ✅ Protected all dashboard routes
3. ✅ Automatic redirect to login
4. ✅ Token-based authentication
5. ✅ Secure user experience

Your app now has proper route protection! 🔒
