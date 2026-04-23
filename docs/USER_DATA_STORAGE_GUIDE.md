# Storing and Retrieving User Data - Complete Guide

## 🔴 What Was Wrong

### Problem:
You were only storing individual fields (token, role, userName) but not the complete user object.

```javascript
// OLD WAY (Incomplete)
localStorage.setItem('token', data.token);
localStorage.setItem('role', data.data.role);
localStorage.setItem('userName', data.data.name);
// Missing: email, _id, createdAt, etc.
```

### Why This Was a Problem:
- Profile page couldn't access email
- Couldn't access user ID
- Couldn't access creation date
- Had to store each field separately (messy)

## ✅ The Solution

### Store Complete User Object as JSON

```javascript
// NEW WAY (Complete)
localStorage.setItem('token', data.token);
localStorage.setItem('role', data.data.role);
localStorage.setItem('user', JSON.stringify(data.data)); // Store entire object
```

## 📝 How It Works

### Step 1: Login Response from Backend
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "_id": "65abc123def456789",
    "name": "John Doe",
    "email": "john@school.com",
    "role": "student",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Step 2: Store in localStorage (Login.jsx)
```javascript
if (response.ok) {
  // Store token
  localStorage.setItem('token', data.token);
  
  // Store role (for quick access)
  localStorage.setItem('role', data.data.role);
  
  // Store complete user object as JSON string
  localStorage.setItem('user', JSON.stringify(data.data));
}
```

**Why JSON.stringify?**
- localStorage can only store strings
- JSON.stringify converts object → string
- Example: `{name: "John"}` → `'{"name":"John"}'`

### Step 3: Retrieve in Profile.jsx
```javascript
// Get user data from localStorage
const getUserData = () => {
  const userString = localStorage.getItem('user'); // Get string
  
  if (userString) {
    return JSON.parse(userString); // Convert string → object
  }
  
  return null; // Return null if no user
};

const user = getUserData();
```

**Why JSON.parse?**
- Converts string back to object
- Example: `'{"name":"John"}'` → `{name: "John"}`

### Step 4: Use the Data
```javascript
const profileData = {
  name: user?.name || "Guest User",
  email: user?.email || "guest@ecoquest.com",
  role: user?.role || "student"
};
```

**What is `user?.name`?**
- Optional chaining operator
- If user exists → returns user.name
- If user is null → returns undefined (no error)
- Then `||` provides fallback value

## 🎯 Complete Example

### Login.jsx (Updated)
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (isLogin) {
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Store token
        localStorage.setItem('token', data.token);
        
        // Store role
        localStorage.setItem('role', data.data.role);
        
        // Store complete user object (IMPORTANT!)
        localStorage.setItem('user', JSON.stringify(data.data));
        
        // Redirect
        navigate('/student-home');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  }
};
```

### Profile.jsx (Updated)
```javascript
function Profile() {
  // Helper function to get user data
  const getUserData = () => {
    const userString = localStorage.getItem('user');
    if (userString) {
      return JSON.parse(userString);
    }
    return null;
  };

  const user = getUserData();

  // Use real user data with fallbacks
  const profileData = {
    name: user?.name || "Guest User",
    email: user?.email || "guest@ecoquest.com",
    role: user?.role || "student",
    joinDate: user?.createdAt 
      ? new Date(user.createdAt).toLocaleDateString('en-US', { 
          month: 'long', 
          year: 'numeric' 
        })
      : "January 2024"
  };

  return (
    <div>
      <h2>{profileData.name}</h2>
      <p>{profileData.email}</p>
      <p>{profileData.role}</p>
    </div>
  );
}
```

## 🔍 Understanding JSON.stringify and JSON.parse

### JSON.stringify (Object → String)
```javascript
const user = {
  name: "John Doe",
  email: "john@school.com",
  role: "student"
};

const userString = JSON.stringify(user);
console.log(userString);
// Output: '{"name":"John Doe","email":"john@school.com","role":"student"}'

localStorage.setItem('user', userString);
```

### JSON.parse (String → Object)
```javascript
const userString = localStorage.getItem('user');
// userString = '{"name":"John Doe","email":"john@school.com","role":"student"}'

const user = JSON.parse(userString);
console.log(user);
// Output: { name: "John Doe", email: "john@school.com", role: "student" }

console.log(user.name); // "John Doe"
console.log(user.email); // "john@school.com"
```

## 🛡️ Safe Data Access with Optional Chaining

### Without Optional Chaining (Can Cause Errors)
```javascript
const user = getUserData(); // might be null

const name = user.name; // ❌ ERROR if user is null
```

### With Optional Chaining (Safe)
```javascript
const user = getUserData(); // might be null

const name = user?.name; // ✅ Returns undefined if user is null (no error)
const name = user?.name || "Guest"; // ✅ With fallback value
```

## 📊 What Gets Stored in localStorage

After login, check DevTools (F12) → Application → Local Storage:

```
Key: token
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Key: role
Value: student

Key: user
Value: {"_id":"65abc123","name":"John Doe","email":"john@school.com","role":"student","createdAt":"2024-01-15T10:30:00.000Z"}
```

## 🧪 Testing Steps

### 1. Login
```
Email: test@school.com
Password: test123
```

### 2. Check localStorage
Open DevTools (F12) → Application → Local Storage
- Should see `user` key with JSON string value

### 3. Go to Profile Page
- Should show your actual name
- Should show your actual email
- Should show your role

### 4. Test in Console
```javascript
// Get user data
const userString = localStorage.getItem('user');
console.log('User String:', userString);

// Parse it
const user = JSON.parse(userString);
console.log('User Object:', user);
console.log('Name:', user.name);
console.log('Email:', user.email);
```

## 🚨 Common Mistakes

### ❌ Mistake 1: Forgetting JSON.stringify
```javascript
localStorage.setItem('user', data.data); // WRONG!
// Stores: [object Object]
```

### ✅ Correct:
```javascript
localStorage.setItem('user', JSON.stringify(data.data)); // CORRECT!
// Stores: {"name":"John","email":"john@school.com"}
```

### ❌ Mistake 2: Forgetting JSON.parse
```javascript
const user = localStorage.getItem('user'); // Returns string
console.log(user.name); // WRONG! user is a string, not object
```

### ✅ Correct:
```javascript
const userString = localStorage.getItem('user');
const user = JSON.parse(userString); // Convert to object
console.log(user.name); // CORRECT!
```

### ❌ Mistake 3: Not Handling Null
```javascript
const user = JSON.parse(localStorage.getItem('user'));
console.log(user.name); // ERROR if user is null
```

### ✅ Correct:
```javascript
const userString = localStorage.getItem('user');
const user = userString ? JSON.parse(userString) : null;
console.log(user?.name || "Guest"); // Safe with fallback
```

## 🎯 Reusable Helper Function

Create a utility file for reusable functions:

### utils/auth.js
```javascript
/**
 * Get user data from localStorage
 * Returns user object or null
 */
export const getUser = () => {
  const userString = localStorage.getItem('user');
  if (userString) {
    try {
      return JSON.parse(userString);
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  }
  return null;
};

/**
 * Save user data to localStorage
 */
export const saveUser = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

/**
 * Clear all user data (logout)
 */
export const clearUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('user');
};
```

### Usage:
```javascript
import { getUser, saveUser, clearUser } from './utils/auth';

// In Profile.jsx
const user = getUser();

// In Login.jsx
saveUser(data.data);

// In Logout
clearUser();
```

## 💡 Key Takeaways

1. ✅ **Store complete user object** - Not just individual fields
2. ✅ **Use JSON.stringify** - When storing objects in localStorage
3. ✅ **Use JSON.parse** - When retrieving objects from localStorage
4. ✅ **Use optional chaining** - `user?.name` to avoid errors
5. ✅ **Provide fallbacks** - `user?.name || "Guest"` for safety
6. ✅ **Handle null cases** - Check if user exists before parsing

## 🚀 What's Fixed Now

- ✅ Profile shows actual logged-in user's name
- ✅ Profile shows actual email
- ✅ Profile shows actual role
- ✅ Profile shows actual join date
- ✅ No more hardcoded placeholder values
- ✅ Safe error handling with optional chaining

Your profile page now displays real user data! 🎉
