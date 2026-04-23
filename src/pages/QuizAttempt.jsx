import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import "./QuizAttempt.css";

function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quizComplete, setQuizComplete] = useState(false);

  useEffect(() => {
    fetchQuiz();
  }, [id]);

  const fetchQuiz = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/quizzes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        setQuiz(data.data);
      }
    } catch (error) {
      console.error('Error fetching quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    const isCorrect = answerIndex === quiz.questions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setAnswers([...answers, {
      questionIndex: currentQuestion,
      selectedAnswer: answerIndex,
      correct: isCorrect
    }]);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      completeQuiz();
    }
  };

  const completeQuiz = async () => {
    const finalScore = Math.round((score / quiz.questions.length) * 100);
    const pointsEarned = finalScore;
    
    try {
      const token = localStorage.getItem('token');
      
      // Submit quiz attempt
      await fetch(`${API_BASE_URL}/api/quizzes/${id}/attempt`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          score: finalScore,
          answers: answers
        })
      });
      
      // Update user points
      await fetch(`${API_BASE_URL}/api/users/game-progress`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          points: pointsEarned,
          gamesCompleted: true
        })
      });
      
      setQuizComplete(true);
    } catch (error) {
      console.error('Error completing quiz:', error);
    }
  };

  if (loading) {
    return <div className="quiz-loading">Loading quiz...</div>;
  }

  if (!quiz) {
    return <div className="quiz-error">Quiz not found</div>;
  }

  if (quizComplete) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    
    return (
      <div className="quiz-complete">
        <h1>🎉 Quiz Complete!</h1>
        <div className="score-display">
          <h2>{score} / {quiz.questions.length}</h2>
          <p>{percentage}%</p>
        </div>
        <p className="points-earned">+{percentage} points earned!</p>
        <div className="complete-actions">
          <button onClick={() => navigate('/quizzes')}>Back to Quizzes</button>
          <button onClick={() => navigate('/leaderboard')}>View Leaderboard</button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="quiz-attempt-container">
      <div className="quiz-header">
        <h2>{quiz.title}</h2>
        <div className="quiz-progress">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </div>
      </div>

      <div className="question-card">
        <h3>{question.question}</h3>
        
        <div className="options-list">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${
                selectedAnswer === index
                  ? isCorrect
                    ? 'correct'
                    : 'incorrect'
                  : ''
              } ${
                showExplanation && index === question.correctAnswer
                  ? 'correct'
                  : ''
              }`}
              onClick={() => handleAnswerSelect(index)}
              disabled={showExplanation}
            >
              {option}
            </button>
          ))}
        </div>

        {showExplanation && (
          <div className="explanation-box">
            <h4>{isCorrect ? '✅ Correct!' : '❌ Incorrect'}</h4>
            <p>{question.explanation}</p>
            <button className="next-btn" onClick={handleNext}>
              {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          </div>
        )}
      </div>

      <div className="quiz-footer">
        <div className="score-tracker">Score: {score}/{currentQuestion + (showExplanation ? 1 : 0)}</div>
      </div>
    </div>
  );
}

export default QuizAttempt;
