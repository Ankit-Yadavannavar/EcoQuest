import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./CreateQuiz.css";

function CreateQuiz() {
  const navigate = useNavigate();
  const [quizData, setQuizData] = useState({
    title: "",
    description: "",
    topic: "",
    grade: "",
    difficulty: "Intermediate",
    timeLimit: 10,
  });
  const [questions, setQuestions] = useState([
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
  ]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [teacherName, setTeacherName] = useState("");

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setTeacherName(data.data.name);
      } catch (e) {}
    };
    fetchTeacher();
  }, []);

  const topics = [
    "Climate Change",
    "Recycling & Waste",
    "Water Conservation",
    "Renewable Energy",
    "Biodiversity",
    "Air Pollution",
    "Soil Conservation",
    "Carbon Footprint",
    "Sustainable Living",
    "Ecosystems",
  ];

  const handleQuizChange = (e) => {
    const { name, value } = e.target;
    setQuizData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleCorrectAnswer = (qIndex, oIndex) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = oIndex;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: "", options: ["", "", "", ""], correctAnswer: 0 },
    ]);
  };

  const removeQuestion = (index) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    // Validation
    if (!quizData.title || !quizData.topic || !quizData.grade) {
      setMessage({ text: "Please fill in the quiz title, topic, and target grade.", type: "error" });
      return;
    }

    const emptyQ = questions.find(
      (q) => !q.question || q.options.some((o) => !o.trim())
    );
    if (emptyQ) {
      setMessage({ text: "Please fill all questions and options.", type: "error" });
      return;
    }

    setSaving(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/api/quizzes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...quizData, questions }),
      });

      if (response.ok) {
        setMessage({ text: "✅ Quiz created successfully!", type: "success" });
        setTimeout(() => navigate("/teacher"), 1500);
      } else {
        const data = await response.json();
        setMessage({ text: data.message || "Failed to save quiz.", type: "error" });
      }
    } catch {
      setMessage({ text: "Server error. Please try again.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-dashboard-container">
      <Sidebar role="teacher" />
      
      <div className="admin-main-content">
        <Navbar role="teacher" userName={teacherName || "Teacher"} />
        
        <div className="admin-content">
          <div className="create-quiz-container">
            <div className="quiz-header">
              <div>
                <h1>📝 Create New Quiz</h1>
                <p>Design an environmental quiz for your students</p>
              </div>
            </div>

      {message.text && (
        <div className={`quiz-message ${message.type}`}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Quiz Details */}
        <div className="form-section">
          <h3>📋 Quiz Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Quiz Title</label>
              <input
                type="text"
                name="title"
                placeholder="e.g., Water Conservation Basics"
                value={quizData.title}
                onChange={handleQuizChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Topic</label>
              <select name="topic" value={quizData.topic} onChange={handleQuizChange} required>
                <option value="">Select Topic</option>
                {topics.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Grade (Required)</label>
              <select name="grade" value={quizData.grade} onChange={handleQuizChange} required>
                <option value="">Select Target Grade</option>
                {[5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g}>Grade {g}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Difficulty</label>
              <select name="difficulty" value={quizData.difficulty} onChange={handleQuizChange}>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Time Limit (minutes)</label>
              <input
                type="number"
                name="timeLimit"
                min="1"
                max="60"
                value={quizData.timeLimit}
                onChange={handleQuizChange}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Description (optional)</label>
            <textarea
              name="description"
              placeholder="Brief description of what this quiz covers..."
              value={quizData.description}
              onChange={handleQuizChange}
              rows={3}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="form-section">
          <div className="section-title-row">
            <h3>❓ Questions ({questions.length})</h3>
            <button type="button" className="add-question-btn" onClick={addQuestion}>
              + Add Question
            </button>
          </div>

          {questions.map((q, qi) => (
            <div key={qi} className="question-card">
              <div className="question-header">
                <span className="q-number">Q{qi + 1}</span>
                {questions.length > 1 && (
                  <button type="button" className="remove-q-btn" onClick={() => removeQuestion(qi)}>
                    ✕ Remove
                  </button>
                )}
              </div>
              <input
                type="text"
                className="question-input"
                placeholder={`Enter question ${qi + 1}...`}
                value={q.question}
                onChange={(e) => handleQuestionChange(qi, e.target.value)}
                required
              />
              <div className="options-grid">
                {q.options.map((opt, oi) => (
                  <div key={oi} className={`option-item ${q.correctAnswer === oi ? "correct" : ""}`}>
                    <input
                      type="radio"
                      name={`correct-${qi}`}
                      checked={q.correctAnswer === oi}
                      onChange={() => handleCorrectAnswer(qi, oi)}
                      title="Mark as correct answer"
                    />
                    <input
                      type="text"
                      placeholder={`Option ${String.fromCharCode(65 + oi)}`}
                      value={opt}
                      onChange={(e) => handleOptionChange(qi, oi, e.target.value)}
                      required
                    />
                  </div>
                ))}
              </div>
              <p className="correct-hint">🟢 Select the radio button next to the correct answer</p>
            </div>
          ))}
        </div>

        <button type="submit" className="save-quiz-btn" disabled={saving}>
          {saving ? "⏳ Saving..." : "💾 Save Quiz"}
        </button>
      </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateQuiz;