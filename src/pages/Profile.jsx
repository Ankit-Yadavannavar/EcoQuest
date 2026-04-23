import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user data from backend
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (response.ok) {
          setUser(data.data);
        } else {
          setError(data.message);
          if (response.status === 401) {
            localStorage.clear();
            navigate('/login');
          }
        }
      } catch (err) {
        setError('Failed to fetch user data');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Format join date
  const joinDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const role = localStorage.getItem('role') || 'student';
  const backPath = role === 'teacher' ? '/teacher' : role === 'admin' ? '/admin' : '/student';

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>👤 My Profile</h1>
        <button className="back-btn" onClick={() => navigate(backPath)}>
          ← Back to Dashboard
        </button>
      </div>
      
      <div className="profile-content">
        <div className="profile-card">
          <div className="avatar">👤</div>
          <h2>{user.name}</h2>
          <p className="email">{user.email}</p>
          <p className="role-badge">{user.role.toUpperCase()}</p>
        </div>
        
        <div className="stats-section">
          <h3>Account Information</h3>
          <div className="stat-item">
            <span>Member Since:</span>
            <span>{joinDate}</span>
          </div>
          <div className="stat-item">
            <span>Role:</span>
            <span>{user.role}</span>
          </div>
          {user.grade && (
            <div className="stat-item">
              <span>Grade:</span>
              <span>Grade {user.grade}</span>
            </div>
          )}
          {user.school && (
            <div className="stat-item">
              <span>School:</span>
              <span>{typeof user.school === 'object' ? user.school.name : user.school}</span>
            </div>
          )}
        </div>

        {user.role === 'student' && (
          <div className="stats-section">
            <h3>Game Progress</h3>
            <div className="stat-item">
              <span>⭐ Points:</span>
              <span>{user.points || 0}</span>
            </div>
            <div className="stat-item">
              <span>🚀 Level:</span>
              <span>{user.level || 1}</span>
            </div>
            <div className="stat-item">
              <span>🎮 Games Completed:</span>
              <span>{user.gamesCompleted || 0}</span>
            </div>
            <div className="stat-item">
              <span>🏅 Badges:</span>
              <span>{user.badges?.length || 0}</span>
            </div>
            {user.badges && user.badges.length > 0 && (
              <div className="badges-display">
                {user.badges.map((badge, index) => (
                  <span key={index} className="badge-tag">{badge}</span>
                ))}
              </div>
            )}
          </div>
        )}

        {user.role === 'teacher' && user.subject && (
          <div className="stats-section">
            <h3>Teaching Info</h3>
            <div className="stat-item">
              <span>Subject:</span>
              <span>{user.subject}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
