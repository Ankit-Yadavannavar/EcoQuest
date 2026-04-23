import { useNavigate } from 'react-router-dom';
import './PendingApproval.css';

function PendingApproval() {
  const navigate = useNavigate();

  return (
    <div className="pending-container">
      <div className="pending-card">
        <div className="pending-icon">⏳</div>
        <h1>Account Pending Approval</h1>
        <p className="pending-desc">
          Your registration has been received! Your account is currently being reviewed.
        </p>

        <div className="pending-steps">
          <div className="step done">
            <div className="step-circle">✓</div>
            <div className="step-info">
              <h4>Registration Complete</h4>
              <p>Your details have been submitted</p>
            </div>
          </div>
          <div className="step active">
            <div className="step-circle">2</div>
            <div className="step-info">
              <h4>Awaiting Approval</h4>
              <p>Your school principal will review and approve your account</p>
            </div>
          </div>
          <div className="step">
            <div className="step-circle">3</div>
            <div className="step-info">
              <h4>Ready to Play!</h4>
              <p>Start playing games, taking quizzes, and earning badges</p>
            </div>
          </div>
        </div>

        <div className="pending-info-box">
          <h4>💡 What happens next?</h4>
          <ul>
            <li>Your school's principal will review your registration</li>
            <li>Once approved, you can login with your email and password</li>
            <li>If you registered as a teacher, you'll be able to create quizzes</li>
            <li>If you registered as a principal, the platform owner will verify your account</li>
          </ul>
        </div>

        <div className="pending-actions">
          <button className="pending-btn-primary" onClick={() => navigate('/login')}>
            ← Back to Login
          </button>
          <button className="pending-btn-secondary" onClick={() => navigate('/')}>
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default PendingApproval;
