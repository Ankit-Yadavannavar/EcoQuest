# Frontend Registration Connected to Backend

## ✅ What Was Updated

The `handleSubmit` function in `Login.jsx` now:
1. Checks if user is registering or logging in
2. Sends registration data to backend API
3. Handles success and error responses
4. Shows alerts to user
5. Switches to login form on success

## 📝 How It Works

### Registration Flow:
```
1. User fills registration form
2. User clicks "Register" button
3. Frontend sends POST request to backend
4. Backend creates user in MongoDB
5. Backend sends success response
6. Frontend shows success alert
7. Form switches to login mode
```

### Code Explanation:

```javascript
// Make async function to use fetch
const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (isLogin) {
    // Login logic (not connected yet)
  } else {
    // REGISTER LOGIC
    try {
      // Send POST request to backend
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'  // Tell backend we're sending JSON
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        })
      });

      // Parse JSON response
      const data = await response.json();

      // Check if request was successful
      if (response.ok) {
        // Show success message
        alert(`Registration successful! Welcome ${data.data.name}`);
        // Switch to login form
        setIsLogin(true);
        // Clear form fields
        setFormData({ name: "", email: "", password: "", role: "student" });
      } else {
        // Show error from backend
        alert(`Registration failed: ${data.message}`);
      }
    } catch (error) {
      // Handle network errors
      alert('Registration failed. Please check if the server is running.');
    }
  }
};
```

## 🧪 Testing Steps

### 1. Start Backend Server
```bash
cd backend
npm run dev
```
Expected output:
```
✅ MongoDB Connected
🚀 Server is running on port 5000
```

### 2. Start Frontend
```bash
cd ecoquest-ui
npm run dev
```

### 3. Test Registration
1. Open browser: `http://localhost:5173`
2. Navigate to Login page
3. Click "Register" tab
4. Fill in:
   - Name: Test User
   - Email: test@school.com
   - Password: test123
   - Role: Student
5. Click "Register"
6. Should see: "Registration successful! Welcome Test User"
7. Form switches to Login tab

### 4. Verify in Backend
Check backend console - you should see the registration request logged.

## 📊 Response Examples

### Success Response (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "...",
    "name": "Test User",
    "email": "test@school.com",
    "role": "student",
    "createdAt": "..."
  }
}
```

### Error Response (400):
```json
{
  "success": false,
  "message": "Email already registered"
}
```

## 🔍 Common Issues & Solutions

### Issue 1: CORS Error
**Error:** "Access to fetch has been blocked by CORS policy"
**Solution:** Backend already has `cors()` enabled in server.js ✅

### Issue 2: Network Error
**Error:** "Failed to fetch"
**Solution:** 
- Make sure backend is running on port 5000
- Check backend URL is correct: `http://localhost:5000`

### Issue 3: Duplicate Email
**Error:** "Email already registered"
**Solution:** Use a different email or delete the user from MongoDB

### Issue 4: Validation Error
**Error:** "Please provide name, email, and password"
**Solution:** Make sure all fields are filled in the form

## 🎯 What Happens on Success

1. ✅ User is created in MongoDB with hashed password
2. ✅ Success alert is shown
3. ✅ Form switches to Login tab
4. ✅ Form fields are cleared
5. ✅ User can now login with the same credentials

## 🚀 Next Steps

1. ✅ Registration connected (DONE)
2. ⏳ Connect Login form to backend
3. ⏳ Store JWT token in localStorage
4. ⏳ Redirect based on role after login
5. ⏳ Add loading states
6. ⏳ Improve error messages

## 💡 Key Points

- **async/await** - Used for handling promises
- **fetch** - Native browser API for HTTP requests
- **JSON.stringify()** - Converts JavaScript object to JSON string
- **response.ok** - Checks if status code is 200-299
- **try/catch** - Handles errors gracefully
- **alert()** - Shows message to user (can be replaced with better UI later)

## 🎨 Future Improvements

- Replace `alert()` with toast notifications
- Add loading spinner during registration
- Show password strength indicator
- Add email format validation
- Disable submit button while processing
- Show success message in UI instead of alert
