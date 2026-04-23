import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Leaderboard.css";

function Leaderboard() {
  const navigate = useNavigate();
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [schoolId, setSchoolId] = useState(null);
  const [studentName, setStudentName] = useState("");

  // Get user's school ID from /api/auth/me
  useEffect(() => {
    const fetchUserSchool = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();
        if (response.ok && data.data.school) {
          const school = data.data.school;
          setSchoolId(typeof school === 'object' ? school._id : school);
          setStudentName(data.data.name);
        }
      } catch (err) {
        console.error('Error fetching user school:', err);
      }
    };
    fetchUserSchool();
  }, []);

  // Fetch leaderboard data from backend
  useEffect(() => {
    if (!schoolId) return;

    const fetchLeaderboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/users/leaderboard`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();

        if (response.ok) {
          setLeaderboardData(data.data);
        } else {
          setError(data.message);
        }
      } catch (err) {
        setError('Failed to fetch leaderboard data');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [schoolId]);

  // Get rank medal
  const getRankMedal = (rank) => {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return rank;
  };

  if (loading) {
    return (
      <div className="leaderboard-container">
        <div className="loading">Loading leaderboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leaderboard-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar role="student" />
      
      <div className="main-content">
        <Navbar role="student" userName={studentName || "Student"} />
        
        <div className="leaderboard-container">
          <div className="leaderboard-header">
            <h1>🏆 School Leaderboard</h1>
          </div>
      
      <div className="leaderboard-content">
        {leaderboardData.length === 0 ? (
          <div className="no-data">No students found. Be the first to play!</div>
        ) : (
          <div className="rankings-table">
            <div className="table-row table-header">
              <div className="cell-rank">Rank</div>
              <div className="cell-name">Name</div>
              <div className="cell-grade">Grade</div>
              <div className="cell-points">Points</div>
              <div className="cell-badges">Badges</div>
            </div>
            
            {leaderboardData.map((player, index) => {
              const rank = index + 1;
              
              return (
                <div key={player._id} className="table-row">
                  <div className="cell-rank">{getRankMedal(rank)}</div>
                  <div className="cell-name">{player.name}</div>
                  <div className="cell-grade">Grade {player.grade || '-'}</div>
                  <div className="cell-points">{player.points}</div>
                  <div className="cell-badges">
                    {player.badges && player.badges.length > 0 ? (
                      <>
                        {player.badges.slice(0, 3).map((badge, i) => (
                          <span key={i} className="badge-icon">{badge}</span>
                        ))}
                        {player.badges.length > 3 && (
                          <span className="badge-more">+{player.badges.length - 3}</span>
                        )}
                      </>
                    ) : (
                      '-'
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      <Footer />
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;