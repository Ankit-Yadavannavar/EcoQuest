import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Quizzes.css";

function Quizzes() {
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [activeTab, setActiveTab] = useState("practice");

  useEffect(() => {
    fetchQuizzes();
  }, [activeTab]);

  const fetchQuizzes = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Get user data for grade & name
      const userResponse = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const userData = await userResponse.json();
      
      if (userResponse.ok) {
        setStudentName(userData.data.name);
        if (userData.data.grade) {
          const grade = userData.data.grade;
          
          const quizzesResponse = await fetch(`${API_BASE_URL}/api/quizzes?grade=${grade}&quizType=${activeTab}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          const quizzesData = await quizzesResponse.json();
          
          if (quizzesResponse.ok) {
            setQuizzes(quizzesData.data || []);
          } else {
            setError(quizzesData.message);
          }
        }
      }
    } catch (err) {
      setError('Failed to fetch quizzes');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateTime = (questionCount) => {
    const minutes = Math.ceil((questionCount * 0.5));
    return `${minutes} min${minutes > 1 ? 's' : ''}`;
  };

  const handleStartQuiz = (quizId) => {
    navigate(`/quiz/${quizId}`);
  };

  if (loading) return <div className="loading">Loading quizzes...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard-container">
      <Sidebar role="student" />
      
      <div className="main-content">
        <Navbar role="student" userName={studentName || "Student"} />
        
        <div className="quizzes-container">
          <div className="quizzes-header" style={{ marginBottom: '20px' }}>
            <h1>📝 Environmental Quizzes</h1>
            <div className="quiz-tabs" style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button 
                onClick={() => setActiveTab('practice')} 
                style={{ padding: '8px 16px', background: activeTab === 'practice' ? '#059669' : '#e5e7eb', color: activeTab === 'practice' ? 'white' : '#374151', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
              >
                📚 Learning Path
              </button>
              <button 
                onClick={() => setActiveTab('assessment')} 
                style={{ padding: '8px 16px', background: activeTab === 'assessment' ? '#059669' : '#e5e7eb', color: activeTab === 'assessment' ? 'white' : '#374151', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
              >
                🏫 Class Assignments
              </button>
            </div>
          </div>
      
      {quizzes.length === 0 ? (
        <div className="no-quizzes">
          <p>No {activeTab === 'practice' ? 'practice quizzes' : 'class assignments'} available for your grade yet.</p>
          <p>Check back later!</p>
        </div>
      ) : (
        <div className="quizzes-grid">
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="quiz-card">
              <h3>{quiz.title}</h3>
              <p>{quiz.subject || quiz.topic}</p>
              <div className="quiz-info" style={{marginBottom: "10px", fontSize: "0.9rem"}}>
                <span style={{ fontWeight: 'bold', color: quiz.difficulty === 'Advanced' ? '#ef4444' : quiz.difficulty === 'Intermediate' ? '#f59e0b' : '#10b981' }}>{quiz.difficulty || 'Intermediate'}</span>
                <span> • {quiz.points || 10} pts</span>
              </div>
              <div className="quiz-info">
                <span>{quiz.questions?.length || 0} Questions</span>
                <span>•</span>
                <span>{calculateTime(quiz.questions?.length || 0)}</span>
              </div>
              <button 
                className="start-btn"
                onClick={() => handleStartQuiz(quiz._id)}
                style={{ marginTop: '12px' }}
              >
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      )}
        </div>
      </div>
    </div>
  );
}

export default Quizzes;
