import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  const games = [
    { emoji: '🧩', name: 'Eco Memory Match', desc: 'Match eco-pairs and learn facts', grade: '5-6' },
    { emoji: '🔤', name: 'Word Scramble', desc: 'Unscramble eco-words', grade: '5-6' },
    { emoji: '♻️', name: 'Waste Sorting', desc: 'Sort waste into right bins', grade: '5-10' },
    { emoji: '🎡', name: 'Quiz Wheel', desc: 'Spin & answer eco-trivia', grade: '7-8' },
    { emoji: '🐍', name: 'Eco Snake', desc: 'Collect eco-items, dodge pollution', grade: '9-10' },
    { emoji: '🌍', name: 'Climate Challenge', desc: 'Be the Environment Minister', grade: '11-12' },
    { emoji: '💧', name: 'Water Heroes', desc: 'Save water with smart choices', grade: '5-12' },
    { emoji: '🌱', name: 'Plant Paradise', desc: 'Grow plants with care decisions', grade: '7-10' },
    { emoji: '🏭', name: 'Carbon Calculator', desc: 'Track your carbon footprint', grade: '9-12' },
    { emoji: '🌍', name: 'Ecosystem Builder', desc: 'Build balanced ecosystems', grade: '7-12' },
  ];

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <nav className="landing-nav">
        <div className="nav-logo">🌍 EcoQuest</div>
        <div className="nav-links">
          <a href="#games">Games</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#for-schools">For Schools</a>
          <button className="nav-login-btn" onClick={() => navigate('/login')}>Login / Register</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🎓 For Karnataka Schools & Colleges</div>
          <h1>
            <span className="gradient-text">Learn to Save the Planet</span>
            <br />Through Fun Games!
          </h1>
          <p className="hero-desc">
            EcoQuest is an interactive environmental education platform with <strong>10 fun games</strong>, quizzes,
            and competitive leaderboards — designed for students from <strong>Grade 5 to 12</strong>.
          </p>
          <div className="hero-actions">
            <button className="hero-btn primary" onClick={() => navigate('/login')}>
              🚀 Get Started Free
            </button>
            <button className="hero-btn secondary" onClick={() => document.getElementById('games').scrollIntoView({ behavior: 'smooth' })}>
              🎮 Explore Games
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span>10</span><small>Fun Games</small></div>
            <div className="hero-stat"><span>80+</span><small>Karnataka <br/> Institutions</small></div>
            <div className="hero-stat"><span>5–12</span><small>All Grades</small></div>
            <div className="hero-stat"><span>4</span><small>Difficulty <br/>Levels</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="eco-orb"></div>
          <div className="floating-cards">
            <div className="float-card c1">🌳</div>
            <div className="float-card c2">🐍</div>
            <div className="float-card c3">🎡</div>
            <div className="float-card c4">♻️</div>
            <div className="float-card c5">💧</div>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section className="section games-section" id="games">
        <h2 className="section-title">🎮 10 Interactive Games — By Grade Level</h2>
        <p className="section-subtitle">Each game adapts to your grade's difficulty level</p>
        <div className="games-grid">
          {games.map((game, i) => (
            <div key={i} className="game-preview-card">
              <span className="game-emoji">{game.emoji}</span>
              <h4>{game.name}</h4>
              <p>{game.desc}</p>
              <span className="game-grade">Grade {game.grade}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="section how-section" id="how-it-works">
        <h2 className="section-title">🔄 How EcoQuest Works</h2>
        <div className="how-grid">
          <div className="how-card">
            <div className="how-num">1</div>
            <h4>Register</h4>
            <p>Students, teachers, or principals sign up and select their school from 80+ Karnataka institutions</p>
          </div>
          <div className="how-card">
            <div className="how-num">2</div>
            <h4>Get Approved</h4>
            <p>Your school principal reviews and approves your account to ensure only real members join</p>
          </div>
          <div className="how-card">
            <div className="how-num">3</div>
            <h4>Play & Learn</h4>
            <p>Access grade-appropriate games, take quizzes, earn points, badges, and climb the leaderboard!</p>
          </div>
          <div className="how-card">
            <div className="how-num">4</div>
            <h4>Track Progress</h4>
            <p>Teachers and principals monitor student performance with detailed analytics and reports</p>
          </div>
        </div>
      </section>

      {/* For Schools Section */}
      <section className="section schools-section" id="for-schools">
        <h2 className="section-title">🏫 For Schools & Colleges</h2>
        <div className="school-features">
          <div className="school-feature">
            <span>👨‍🎓</span>
            <h4>Students</h4>
            <ul>
              <li>10 interactive eco-games</li>
              <li>Grade-based difficulty (5-12)</li>
              <li>Points, badges & leaderboards</li>
              <li>Take teacher-created quizzes</li>
            </ul>
          </div>
          <div className="school-feature">
            <span>👨‍🏫</span>
            <h4>Teachers</h4>
            <ul>
              <li>Create custom quizzes</li>
              <li>Track assigned students</li>
              <li>View performance reports</li>
              <li>Grade-wise analytics</li>
            </ul>
          </div>
          <div className="school-feature">
            <span>🏫</span>
            <h4>Principals</h4>
            <ul>
              <li>Approve students & teachers</li>
              <li>Assign students to teachers</li>
              <li>School-wide analytics</li>
              <li>Complete user management</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Grade Tiers */}
      <section className="section tiers-section">
        <h2 className="section-title">📊 Grade-Based Difficulty</h2>
        <div className="tiers-grid">
          <div className="tier-card tier-explorer">
            <h4>🔰 Explorer</h4>
            <span className="tier-grades">Grade 5-6 • School</span>
            <p>Simple, fun games with colorful visuals. Learn basic eco-concepts through play!</p>
          </div>
          <div className="tier-card tier-adventurer">
            <h4>⚔️ Adventurer</h4>
            <span className="tier-grades">Grade 7-8 • School</span>
            <p>More complex scenarios, spin wheels, ecosystem challenges with deeper learning!</p>
          </div>
          <div className="tier-card tier-champion">
            <h4>🏆 Champion</h4>
            <span className="tier-grades">Grade 9-10 • School</span>
            <p>Advanced games, carbon footprint analysis, and real-world environmental data!</p>
          </div>
          <div className="tier-card tier-master">
            <h4>👑 Master</h4>
            <span className="tier-grades">Grade 11-12 • College (PUC)</span>
            <p>Policy simulations, sustainability audits, and environmental leadership challenges!</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="cta-content">
          <h2>Ready to Make Your School Eco-Friendly?</h2>
          <p>Join 80+ Karnataka institutions already using EcoQuest</p>
          <button className="hero-btn primary" onClick={() => navigate('/login')}>
            🚀 Start Now — It's Free!
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🌍 EcoQuest</h3>
            <p>Learn, Play, Save the Planet</p>
          </div>
          <div className="footer-links">
            <span>For Karnataka Schools & Colleges</span>
            <span>Grades 5-12</span>
            <span>10 Interactive Games</span>
          </div>
        </div>
        <p className="footer-copyright">© 2026 EcoQuest. Built for Karnataka Education.</p>
      </footer>
    </div>
  );
}

export default Landing;
