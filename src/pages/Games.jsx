import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL, getGradeTier, getGamesForGrade } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Games.css";
import "./StudentDashboard.css";

function Games() {
  const navigate = useNavigate();
  const [grade, setGrade] = useState(null);
  const [tier, setTier] = useState(null);
  const [games, setGames] = useState([]);
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const fetchGrade = async () => {
      let userGrade = localStorage.getItem('grade');
      const storedName = localStorage.getItem('userName');
      if (storedName) setUserName(storedName);

      if (!userGrade) {
        try {
          const token = localStorage.getItem('token');
          const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const data = await res.json();
          if (res.ok && data.data.grade) {
            userGrade = data.data.grade;
            localStorage.setItem('grade', userGrade);
            if (data.data.name) setUserName(data.data.name);
          }
        } catch (e) {
          // Default to grade 5
        }
      }

      const g = parseInt(userGrade) || 5;
      setGrade(g);
      setTier(getGradeTier(g));
      setGames(getGamesForGrade(g));
    };

    fetchGrade();
  }, []);

  const getDifficultyLabel = (level) => {
    const labels = { 1: 'Easy', 2: 'Medium', 3: 'Hard', 4: 'Advanced' };
    return labels[level] || 'Easy';
  };

  const getDifficultyClass = (level) => {
    const classes = { 1: 'easy', 2: 'medium', 3: 'hard', 4: 'advanced' };
    return classes[level] || 'easy';
  };

  if (!tier) return <div className="loading-screen">Loading games...</div>;

  return (
    <div className="dashboard-container">
      <Sidebar role="student" />

      <div className="main-content">
        <Navbar role="student" userName={userName} />

        <div className="games-container">
          <div className="games-header">
            <div>
              <h1>🎮 Your Games</h1>
              <span className="grade-badge" style={{ background: tier.color }}>
                Grade {grade} • {tier.label} Level
              </span>
            </div>
          </div>

          <div className="games-grid">
            {games.map((game, index) => (
              <div
                key={game.id + index}
                className="game-card"
                style={{ animationDelay: `${0.1 + index * 0.05}s` }}
              >
                <div className="game-card-icon">{game.icon}</div>
                <span className={`difficulty-badge ${getDifficultyClass(game.difficulty)}`}>
                  {'★'.repeat(game.difficulty)} {getDifficultyLabel(game.difficulty)}
                </span>
                <h3>{game.name}</h3>
                <p>{game.desc}</p>
                <button className="play-btn" onClick={() => navigate(game.path)}>
                  Play Now →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Games;