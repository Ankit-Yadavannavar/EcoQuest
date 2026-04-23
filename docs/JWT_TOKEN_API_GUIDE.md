# How to Send JWT Token with API Requests

## 🔑 Basic Concept

When accessing protected routes, you need to send your JWT token in the **Authorization header**.

### Format:
```
Authorization: Bearer <your_token_here>
```

## 📝 Step-by-Step Guide

### Step 1: Get Token from localStorage
```javascript
const token = localStorage.getItem('token');
```

### Step 2: Add Token to Headers
```javascript
headers: {
  'Authorization': `Bearer ${token}`
}
```

### Step 3: Make API Request
```javascript
fetch('http://localhost:5000/api/student/dashboard', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
```

## 💡 Complete Example

### Example 1: GET Request (Fetch Student Dashboard)
```javascript
// Get token from localStorage
const token = localStorage.getItem('token');

// Make API request with token
fetch('http://localhost:5000/api/student/dashboard', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(response => response.json())
.then(data => {
  console.log('Dashboard data:', data);
})
.catch(error => {
  console.error('Error:', error);
});
```

### Example 2: POST Request (Create Quiz)
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:5000/api/teacher/create-quiz', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    title: 'Climate Change Quiz',
    questions: [...]
  })
})
.then(response => response.json())
.then(data => {
  console.log('Quiz created:', data);
})
.catch(error => {
  console.error('Error:', error);
});
```

### Example 3: Using async/await (Recommended)
```javascript
const fetchDashboard = async () => {
  try {
    // Get token
    const token = localStorage.getItem('token');
    
    // Make request
    const response = await fetch('http://localhost:5000/api/student/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    // Parse response
    const data = await response.json();
    
    // Use data
    console.log('Dashboard:', data);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Call the function
fetchDashboard();
```

## 🎯 Real-World Example in React Component

### StudentDashboard.jsx
```javascript
import { useState, useEffect } from 'react';

function StudentDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard data when component loads
    const fetchData = async () => {
      try {
        // Get token from localStorage
        const token = localStorage.getItem('token');
        
        // Make API request with token
        const response = await fetch('http://localhost:5000/api/student/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        const data = await response.json();
        
        if (response.ok) {
          setDashboardData(data);
        } else {
          console.error('Error:', data.message);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Welcome, {dashboardData?.user?.name}</h1>
      {/* Display dashboard data */}
    </div>
  );
}

export default StudentDashboard;
```

## 🔧 Reusable API Helper Function

Create a helper function to avoid repeating code:

### utils/api.js
```javascript
/**
 * Make authenticated API request
 * Automatically adds token from localStorage
 */
export const fetchWithAuth = async (url, options = {}) => {
  // Get token from localStorage
  const token = localStorage.getItem('token');
  
  // Add Authorization header
  const headers = {
    ...options.headers,
    'Authorization': `Bearer ${token}`
  };
  
  // Make request
  const response = await fetch(url, {
    ...options,
    headers
  });
  
  return response;
};
```

### Usage:
```javascript
import { fetchWithAuth } from './utils/api';

// GET request
const response = await fetchWithAuth('http://localhost:5000/api/student/dashboard');
const data = await response.json();

// POST request
const response = await fetchWithAuth('http://localhost:5000/api/teacher/quiz', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ title: 'New Quiz' })
});
```

## 📊 Different Request Types

### GET Request (Fetch Data)
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:5000/api/student/profile', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### POST Request (Create Data)
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:5000/api/student/submit-quiz', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    quizId: '123',
    answers: ['A', 'B', 'C']
  })
});
```

### PUT Request (Update Data)
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:5000/api/student/profile', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    name: 'Updated Name'
  })
});
```

### DELETE Request (Delete Data)
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:5000/api/teacher/quiz/123', {
  method: 'DELETE',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## 🚨 Error Handling

### Handle 401 Unauthorized (Token Invalid/Expired)
```javascript
const fetchData = async () => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/student/dashboard', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  if (response.status === 401) {
    // Token is invalid or expired
    alert('Session expired. Please login again.');
    localStorage.clear();
    window.location.href = '/login';
    return;
  }
  
  const data = await response.json();
  console.log(data);
};
```

### Handle 403 Forbidden (Wrong Role)
```javascript
if (response.status === 403) {
  alert('Access denied. You do not have permission.');
  return;
}
```

## 🔍 Common Mistakes

### ❌ Wrong: Missing "Bearer" prefix
```javascript
headers: {
  'Authorization': token  // WRONG!
}
```

### ✅ Correct: Include "Bearer" prefix
```javascript
headers: {
  'Authorization': `Bearer ${token}`  // CORRECT!
}
```

### ❌ Wrong: Hardcoded token
```javascript
headers: {
  'Authorization': 'Bearer abc123...'  // WRONG!
}
```

### ✅ Correct: Get token from localStorage
```javascript
const token = localStorage.getItem('token');
headers: {
  'Authorization': `Bearer ${token}`  // CORRECT!
}
```

## 📱 Testing in Browser Console

Open DevTools Console (F12) and try:

```javascript
// Get your token
const token = localStorage.getItem('token');
console.log('Token:', token);

// Test API call
fetch('http://localhost:5000/api/student/dashboard', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(res => res.json())
.then(data => console.log('Response:', data));
```

## 🎯 Quick Reference

### Template for Protected API Calls:
```javascript
// 1. Get token
const token = localStorage.getItem('token');

// 2. Make request with token
const response = await fetch('YOUR_API_URL', {
  method: 'GET',  // or POST, PUT, DELETE
  headers: {
    'Content-Type': 'application/json',  // for POST/PUT
    'Authorization': `Bearer ${token}`    // REQUIRED for protected routes
  },
  body: JSON.stringify(data)  // for POST/PUT only
});

// 3. Handle response
const result = await response.json();
console.log(result);
```

## 💡 Key Points to Remember

1. ✅ Always get token from localStorage
2. ✅ Use format: `Bearer ${token}` (with space after Bearer)
3. ✅ Add Authorization header to ALL protected requests
4. ✅ Handle 401 errors (redirect to login)
5. ✅ Check if token exists before making request

## 🚀 Next Steps

1. ✅ Understand how to send token (DONE)
2. ⏳ Create reusable API helper function
3. ⏳ Add automatic token refresh
4. ⏳ Handle token expiration gracefully
5. ⏳ Add loading states to API calls

Your frontend can now communicate with protected backend routes! 🎉
