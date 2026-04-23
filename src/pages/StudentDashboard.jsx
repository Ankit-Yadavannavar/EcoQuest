import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (response.ok) {
          setUserData(data.data);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Get level name based on points
  const getLevelName = (points) => {
    if (points >= 500) return "Eco Master";
    if (points >= 300) return "Eco Warrior";
    if (points >= 150) return "Eco Champion";
    if (points >= 50) return "Eco Explorer";
    return "Eco Beginner";
  };

  // Calculate progress to next level
  const getProgressToNextLevel = (points) => {
    const levels = [0, 50, 150, 300, 500];
    const currentLevelIndex = levels.findIndex((level, index) => {
      return points < levels[index + 1] || index === levels.length - 1;
    });
    
    if (currentLevelIndex === levels.length - 1) return 100;
    
    const currentLevelPoints = levels[currentLevelIndex];
    const nextLevelPoints = levels[currentLevelIndex + 1];
    const progress = ((points - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100;
    return Math.min(100, Math.max(0, progress));
  };

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  const points = userData?.points || 0;
  const badges = userData?.badges || [];
  const gamesCompleted = userData?.gamesCompleted || 0;
  const level = userData?.level || 1;
  const levelName = getLevelName(points);
  const progress = getProgressToNextLevel(points);

  return (
    <div className="dashboard-container">
      <Sidebar role="student" />

      <div className="main-content">
        <Navbar role="student" userName={userData?.name || "Student"} />

        <div className="dashboard-content">
          {/* Welcome Header */}
          <div className="welcome-banner">
            <div className="welcome-text">
              <h1>Welcome back, {userData?.name}! 🌱</h1>
              <p>Continue your journey to save the planet</p>
            </div>
            <div className="level-badge">
              <div className="level-number">Level {level}</div>
              <div className="level-name">{levelName}</div>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="stats-grid">
            <div className="stat-card points">
              <div className="stat-icon">⭐</div>
              <div className="stat-details">
                <div className="stat-value">{points}</div>
                <div className="stat-label">Total Points</div>
              </div>
            </div>

            <div className="stat-card badges">
              <div className="stat-icon">🏅</div>
              <div className="stat-details">
                <div className="stat-value">{badges.length}</div>
                <div className="stat-label">Badges Earned</div>
              </div>
            </div>

            <div className="stat-card games">
              <div className="stat-icon">🎮</div>
              <div className="stat-details">
                <div className="stat-value">{gamesCompleted}</div>
                <div className="stat-label">Games Completed</div>
              </div>
            </div>

            <div className="stat-card level">
              <div className="stat-icon">🚀</div>
              <div className="stat-details">
                <div className="stat-value">{level}</div>
                <div className="stat-label">Current Level</div>
              </div>
            </div>
          </div>

          {/* Progress to Next Level */}
          <div className="progress-card">
            <div className="progress-header">
              <h3>Progress to Next Level</h3>
              <span className="progress-percentage">{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="progress-hint">Keep playing games to level up!</p>
          </div>

          {/* Earned Badges */}
          {badges.length > 0 && (
            <div className="badges-section">
              <h3>Your Badges</h3>
              <div className="badges-display">
                {badges.map((badge, index) => (
                  <div key={index} className="badge-item">
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn games" onClick={() => navigate('/games')}>
                <span className="btn-icon">🎮</span>
                <span className="btn-text">Play Games</span>
              </button>
              <button className="action-btn leaderboard" onClick={() => navigate('/leaderboard')}>
                <span className="btn-icon">🏆</span>
                <span className="btn-text">Leaderboard</span>
              </button>
              <button className="action-btn profile" onClick={() => navigate('/profile')}>
                <span className="btn-icon">👤</span>
                <span className="btn-text">My Profile</span>
              </button>
            </div>
          </div>

          {/* About Section */}
          <div className="about-section">
            <h3>About EcoQuest</h3>
            <p>
              EcoQuest is an educational platform designed to teach students about environmental 
              conservation through interactive games and challenges. Learn about waste management, 
              renewable energy, carbon footprint, and sustainable living while earning points and badges!
            </p>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;