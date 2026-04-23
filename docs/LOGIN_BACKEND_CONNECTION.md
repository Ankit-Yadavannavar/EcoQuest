# Login Connected to Backend with JWT

## ✅ What Was Updated

The login functionality now:
1. Sends email and password to backend
2. Receives JWT token and user data
3. Stores token in localStorage
4. Stores role in localStorage
5. Redirects based on user role
6. Handles invalid login errors

## 📝 How It Works

### Login Flow:
```
1. User enters email and password
2. Frontend sends POST request to /api/auth/login
3. Backend verifies credentials
4. Backend generates JWT token
5. Backend sends token + user data
6. Frontend stores token in localStorage
7. Frontend redirects based on role
```

### Code Explanation:

```javascript
// LOGIN LOGIC
if (isLogin) {
  try {
    // Send login request to backend
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password
      })
    });

    const data = await response.json();

    if (response.ok) {
      // Store token and user info in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.data.role);
      localStorage.setItem('userName', data.data.name);
      
      // Redirect based on role
      if (data.data.role === 'student') {
        navigate('/student-home');
      } else if (data.data.role === 'teacher') {
        navigate('/teacher');
      } else if (data.data.role === 'admin') {
        navigate('/admin');
      }
    } else {
      // Show error message
      alert(`Login failed: ${data.message}`);
    }
  } catch (error) {
    alert('Login failed. Please check if the server is running.');
  }
}
```

## 🔐 How Token Storage Works

### localStorage Explained:

**localStorage** is a browser feature that stores data permanently (until manually cleared).

```javascript
// Store data
localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
localStorage.setItem('role', 'student');
localStorage.setItem('userName', 'John Doe');

// Retrieve data
const token = localStorage.getItem('token');
const role = localStorage.getItem('role');
const userName = localStorage.getItem('userName');

// Remove data (logout)
localStorage.removeItem('token');
localStorage.removeItem('role');
localStorage.removeItem('userName');

// Clear all data
localStorage.clear();
```

### What We Store:

1. **token** - JWT token for authentication
   - Used to access protected routes
   - Sent in Authorization header
   - Example: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

2. **role** - User's role (student/teacher/admin)
   - Used for role-based UI rendering
   - Used for conditional navigation
   - Example: `student`

3. **userName** - User's name
   - Used to display welcome messages
   - Used in dashboard headers
   - Example: `John Doe`

## 🧪 Testing Steps

### 1. Start Backend
```bash
cd backend
npm run dev
```

### 2. Start Frontend
```bash
cd ecoquest-ui
npm run dev
```

### 3. Register a User First
1. Go to Login page
2. Click "Register" tab
3. Fill in details:
   - Name: Test Student
   - Email: student@test.com
   - Password: test123
   - Role: Student
4. Click "Register"

### 4. Login with Credentials
1. Click "Login" tab
2. Enter:
   - Email: student@test.com
   - Password: test123
3. Click "Login"
4. Should see: "Welcome back, Test Student!"
5. Redirected to: `/student-home`

### 5. Check localStorage
Open browser DevTools (F12) → Application/Storage → Local Storage
You should see:
- `token`: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
- `role`: student
- `userName`: Test Student

## 📊 Backend Response Example

### Success Response (200):
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YWJjMTIzZGVmNDU2Nzg5Iiwicm9sZSI6InN0dWRlbnQiLCJpYXQiOjE3MDUzMjAwMDAsImV4cCI6MTcwNTkyNDgwMH0.abc123...",
  "data": {
    "_id": "65abc123def456789",
    "name": "Test Student",
    "email": "student@test.com",
    "role": "student"
  }
}
```

### Error Response (401):
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

## 🔍 Role-Based Redirection

| Role    | Redirect To      |
|---------|------------------|
| student | /student-home    |
| teacher | /teacher         |
| admin   | /admin           |

## 🚨 Error Handling

### Invalid Credentials
**Error:** "Invalid email or password"
**Cause:** Wrong email or password
**Solution:** Check credentials and try again

### Network Error
**Error:** "Please check if the server is running"
**Cause:** Backend server is not running
**Solution:** Start backend with `npm run dev`

### User Not Found
**Error:** "Invalid email or password"
**Cause:** User doesn't exist in database
**Solution:** Register first, then login

## 🔒 Using the Token for Protected Routes

After login, you can use the stored token to access protected routes:

```javascript
// Example: Fetch student dashboard data
const token = localStorage.getItem('token');

fetch('http://localhost:5000/api/student/dashboard', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(res => res.json())
.then(data => console.log(data));
```

## 🎯 Complete Authentication Flow

```
1. Register → User created in MongoDB
2. Login → Get JWT token
3. Store token → localStorage.setItem('token', token)
4. Access protected routes → Send token in Authorization header
5. Logout → localStorage.clear()
```

## 💡 Key Points

- **Token is stored in localStorage** - Persists across page refreshes
- **Token expires in 7 days** - User needs to login again after expiration
- **Role determines redirect** - Different dashboards for different roles
- **Token format**: `Bearer <token>` when sending to backend
- **Security**: Never share your token, it's like a password

## 🚀 Next Steps

1. ✅ Registration connected (DONE)
2. ✅ Login connected (DONE)
3. ✅ Token storage (DONE)
4. ✅ Role-based redirect (DONE)
5. ⏳ Use token for protected routes
6. ⏳ Add logout functionality
7. ⏳ Add loading states
8. ⏳ Persist login on page refresh

## 🔓 Logout Implementation (Future)

```javascript
const handleLogout = () => {
  // Clear all stored data
  localStorage.clear();
  // Or remove specific items
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('userName');
  // Redirect to login
  navigate('/login');
};
```

## 🛡️ Security Best Practices

1. ✅ Token stored in localStorage (simple, works for learning)
2. ✅ Password sent over HTTPS in production
3. ✅ Token has expiration (7 days)
4. ⏳ Add token refresh mechanism (advanced)
5. ⏳ Use httpOnly cookies (more secure, advanced)

Your login is now fully connected to the backend with JWT authentication! 🎉
