import { useNavigate } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <div className="notfound-icon">🌍</div>
        <h1>404</h1>
        <p>Oops! This page doesn't exist in our ecosystem.</p>
        <div className="notfound-actions">
          <button onClick={() => navigate('/')}>🏠 Go Home</button>
          <button onClick={() => navigate('/login')} className="secondary">🔑 Login</button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
