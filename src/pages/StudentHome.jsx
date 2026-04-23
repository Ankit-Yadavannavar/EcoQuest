import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL, getGamesForGrade, getGradeTier } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./StudentHome.css";
import "./StudentDashboard.css";

function StudentHome() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [ecoTip, setEcoTip] = useState(null);

  const ecoTips = [
    { icon: "💧", tip: "Turn off the tap while brushing teeth — saves 6 liters per minute!" },
    { icon: "🌳", tip: "One tree absorbs ~22 kg of CO₂ per year. Plant one today!" },
    { icon: "♻️", tip: "Recycling one aluminum can saves enough energy to run a TV for 3 hours." },
    { icon: "🚲", tip: "Cycling instead of driving saves 240g of CO₂ per kilometer." },
    { icon: "💡", tip: "Switching to LED bulbs saves 75% of energy compared to incandescent bulbs." },
    { icon: "🛍️", tip: "A single plastic bag takes 1,000 years to decompose in a landfill." },
  ];

  useEffect(() => {
    setEcoTip(ecoTips[Math.floor(Math.random() * ecoTips.length)]);
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setUserData(data.data);
    } catch (e) {
      console.error("Error:", e);
    }
  };

  const grade = parseInt(localStorage.getItem("grade")) || 5;
  const tier = getGradeTier(grade);
  const games = getGamesForGrade(grade);
  const userName = userData?.name || "Explorer";

  const quickActions = [
    { icon: "🎮", title: "Play Games", desc: "Jump into fun eco-games", path: "/games", color: "#10b981" },
    { icon: "📝", title: "Take Quiz", desc: "Test your knowledge", path: "/quizzes", color: "#3b82f6" },
    { icon: "🏆", title: "Leaderboard", desc: "See the top eco-heroes", path: "/leaderboard", color: "#f59e0b" },
    { icon: "📊", title: "Dashboard", desc: "Track your progress", path: "/student", color: "#8b5cf6" },
  ];

  return (
    <div className="dashboard-container">
      <Sidebar role="student" />

      <div className="main-content">
        <Navbar role="student" userName={userName} />

        <div className="student-home">
          {/* ─── Welcome Header ─── */}
          <div className="home-hero">
            <div className="hero-text">
              <span className="greeting-tag" style={{ background: tier.color }}>
                Grade {grade} • {tier.label}
              </span>
              <h1>Welcome back, {userName}! 🌍</h1>
              <p>Your eco-journey continues — explore, play, and level up!</p>
            </div>
            <div className="hero-mascot">🌱</div>
          </div>

          {/* ─── Eco Tip of the Day ─── */}
          {ecoTip && (
            <div className="eco-tip-card">
              <div className="tip-icon">{ecoTip.icon}</div>
              <div className="tip-content">
                <span className="tip-label">💡 Eco Tip of the Day</span>
                <p>{ecoTip.tip}</p>
              </div>
            </div>
          )}

          {/* ─── Quick Actions ─── */}
          <div className="quick-actions">
            {quickActions.map((action, i) => (
              <div
                key={i}
                className="action-card"
                onClick={() => navigate(action.path)}
                style={{ animationDelay: `${i * 0.08}s`, borderTop: `3px solid ${action.color}` }}
              >
                <div className="action-icon">{action.icon}</div>
                <h3>{action.title}</h3>
                <p>{action.desc}</p>
              </div>
            ))}
          </div>

          {/* ─── Featured Games ─── */}
          <div className="featured-section">
            <h2>🎮 Your Games</h2>
            <div className="featured-games">
              {games.slice(0, 3).map((game, i) => (
                <div key={i} className="game-preview" onClick={() => navigate(game.path)}>
                  <div className="game-icon">{game.icon}</div>
                  <div className="game-info">
                    <h4>{game.name}</h4>
                    <p>{game.desc}</p>
                  </div>
                  <span className="play-arrow">→</span>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Dashboard Link ─── */}
          <div className="dashboard-link">
            <button className="dashboard-btn" onClick={() => navigate("/student")}>
              Go to Full Dashboard →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentHome;