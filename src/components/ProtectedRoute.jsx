import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * Checks if user is authenticated (has token in localStorage)
 * If authenticated → renders the children (protected page)
 * If not authenticated → redirects to /login
 */
function ProtectedRoute({ children }) {
  // Check if token exists in localStorage
  const token = localStorage.getItem('token');

  // If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists, render the protected page
  return children;
}

export default ProtectedRoute;
