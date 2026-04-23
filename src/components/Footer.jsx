import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section footer-brand">
          <h3>🌍 EcoQuest</h3>
          <p>Learn, Play, and Save the Planet</p>
          <p className="footer-tagline">An interactive environmental education platform for Karnataka schools</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/games">🎮 Games</Link></li>
            <li><Link to="/quizzes">📝 Quizzes</Link></li>
            <li><Link to="/leaderboard">🏆 Leaderboard</Link></li>
            <li><Link to="/profile">👤 Profile</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>About</h4>
          <ul>
            <li><span>Aligned with KSEEB Syllabus</span></li>
            <li><span>Grades 5–12 (PUC)</span></li>
            <li><span>Karnataka, India</span></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <p>📧 info@ecoquest.edu</p>
          <p>📱 +91 1234567890</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} EcoQuest. All rights reserved. | Made with 💚 for the Planet</p>
      </div>
    </footer>
  );
}

export default Footer;
