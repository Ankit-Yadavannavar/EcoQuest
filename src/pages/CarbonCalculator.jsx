import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config';
import './CarbonCalculator.css';

const QUESTIONS = [
  {
    category: 'Transportation',
    icon: '🚗',
    question: 'How do you usually travel to school?',
    options: [
      { answer: 'Car (alone)', carbon: 839, icon: '🚘', tip: 'Carpooling with 3 friends reduces your footprint by 75%!' },
      { answer: 'School Bus / Carpool', carbon: 219, icon: '🚌', tip: 'Shared transport is one of the best choices!' },
      { answer: 'Bicycle / Walk', carbon: 0, icon: '🚴', tip: 'Zero emissions + better health = win-win!' },
    ]
  },
  {
    category: 'Diet',
    icon: '🍽️',
    question: 'How often do you eat meat?',
    options: [
      { answer: 'Every meal', carbon: 2628, icon: '🥩', tip: 'Reducing to 3x/week cuts food emissions by 60%' },
      { answer: 'Few times a week', carbon: 1387, icon: '🥗', tip: 'Balanced! Try "Meatless Mondays" to do even better' },
      { answer: 'Rarely / Vegetarian', carbon: 620, icon: '🥦', tip: 'You\'re saving 2,000kg CO₂/year — like planting 91 trees!' },
    ]
  },
  {
    category: 'Energy',
    icon: '⚡',
    question: 'How is your home heated?',
    options: [
      { answer: 'Natural Gas', carbon: 1497, icon: '🔥', tip: 'Lower thermostat by 2°F saves 6% on heating bills' },
      { answer: 'Electric (grid)', carbon: 1168, icon: '🔌', tip: 'Switch to a renewable energy plan if available!' },
      { answer: 'Solar / Renewable', carbon: 73, icon: '☀️', tip: 'You\'re preventing 1,400kg CO₂/year — amazing!' },
    ]
  },
  {
    category: 'Shopping',
    icon: '🛍️',
    question: 'How often do you buy new clothes?',
    options: [
      { answer: 'Monthly (fast fashion)', carbon: 800, icon: '👗', tip: 'Fast fashion is the 3rd largest polluter globally!' },
      { answer: 'Seasonally', carbon: 400, icon: '👕', tip: 'Less frequent shopping = less textile waste' },
      { answer: 'Rarely / Secondhand', carbon: 50, icon: '♻️', tip: 'Thrift shopping prevents 15kg of CO₂ per garment!' },
    ]
  },
  {
    category: 'Digital',
    icon: '📱',
    question: 'How many hours daily on screens (streaming, gaming)?',
    options: [
      { answer: '6+ hours', carbon: 400, icon: '🖥️', tip: 'Streaming 1hr = boiling 6 kettles in CO₂ emissions!' },
      { answer: '3-5 hours', carbon: 200, icon: '📱', tip: 'Downloading instead of streaming saves energy!' },
      { answer: '1-2 hours', carbon: 80, icon: '📖', tip: 'Low screen time = low digital carbon footprint!' },
    ]
  }
];

function CarbonCalculator() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [totalCarbon, setTotalCarbon] = useState(0);
  const [choices, setChoices] = useState([]);
  const [showTip, setShowTip] = useState(false);
  const [currentChoice, setCurrentChoice] = useState(null);
  const [complete, setComplete] = useState(false);

  const handleSelect = (option) => {
    setTotalCarbon(totalCarbon + option.carbon);
    setChoices([...choices, { ...option, category: QUESTIONS[current].category }]);
    setCurrentChoice(option);
    setShowTip(true);
  };

  const handleNext = () => {
    setShowTip(false);
    if (current < QUESTIONS.length - 1) {
      setCurrent(current + 1);
    } else {
      setComplete(true);
      saveScore();
    }
  };

  const saveScore = async () => {
    try {
      const token = localStorage.getItem('token');
      const score = Math.max(0, 100 - Math.round((totalCarbon / 6000) * 100));
      await fetch(`${API_BASE_URL}/api/users/game-progress`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ points: score, badges: score >= 80 ? ['🌍 Carbon Hero'] : [], gamesCompleted: true })
      });
    } catch (e) { /* silent */ }
  };

  const handleRestart = () => {
    setCurrent(0);
    setTotalCarbon(0);
    setChoices([]);
    setShowTip(false);
    setCurrentChoice(null);
    setComplete(false);
  };

  const nationalAvg = 6000;
  const getGrade = () => {
    const pct = (totalCarbon / nationalAvg) * 100;
    if (pct <= 20) return { label: 'A+ Eco Champion!', color: '#10b981', emoji: '🌟' };
    if (pct <= 40) return { label: 'A Green Leader', color: '#34d399', emoji: '🌿' };
    if (pct <= 60) return { label: 'B Doing Good', color: '#fbbf24', emoji: '🌱' };
    if (pct <= 80) return { label: 'C Room to Improve', color: '#f97316', emoji: '⚡' };
    return { label: 'D High Footprint', color: '#ef4444', emoji: '🏭' };
  };

  if (complete) {
    const result = getGrade();
    return (
      <div className="carbon-complete">
        <div className="complete-card">
          <div className="result-emoji">{result.emoji}</div>
          <h1>Your Carbon Footprint</h1>
          <div className="carbon-total-display">
            <span className="carbon-number">{totalCarbon.toLocaleString()}</span>
            <span className="carbon-unit">kg CO₂/year</span>
          </div>
          <h2 style={{ color: result.color }}>{result.label}</h2>
          <div className="comparison-bar">
            <div className="bar-bg">
              <div className="bar-you" style={{ width: `${Math.min(100, (totalCarbon / nationalAvg) * 100)}%`, background: result.color }}></div>
            </div>
            <div className="bar-labels">
              <span>You: {totalCarbon}kg</span>
              <span>Average: {nationalAvg}kg</span>
            </div>
          </div>
          <div className="breakdown">
            <h3>Your Breakdown</h3>
            {choices.map((c, i) => (
              <div key={i} className="breakdown-item">
                <span>{c.icon} {c.category}</span>
                <span>{c.carbon}kg</span>
              </div>
            ))}
          </div>
          <div className="complete-actions">
            <button className="play-again-btn" onClick={handleRestart}>Try Again</button>
            <button className="nav-btn" onClick={() => navigate('/games')}>Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[current];

  return (
    <div className="carbon-container">
      <div className="carbon-header">
        <button className="back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🏭 Carbon Footprint Calculator</h1>
        <div className="progress-info">{current + 1}/{QUESTIONS.length}</div>
      </div>

      <div className="carbon-progress">
        <div className="carbon-progress-fill" style={{ width: `${((current + 1) / QUESTIONS.length) * 100}%` }}></div>
      </div>

      <div className="carbon-running-total">
        Your footprint so far: <strong>{totalCarbon.toLocaleString()} kg CO₂/year</strong>
      </div>

      <div className="question-card">
        <span className="q-category">{q.icon} {q.category}</span>
        <h2>{q.question}</h2>

        {!showTip ? (
          <div className="carbon-options">
            {q.options.map((opt, i) => (
              <button key={i} className="carbon-option" onClick={() => handleSelect(opt)}>
                <span className="co-icon">{opt.icon}</span>
                <div className="co-info">
                  <span className="co-name">{opt.answer}</span>
                  <span className="co-carbon">{opt.carbon.toLocaleString()} kg CO₂/year</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="carbon-tip">
            <div className="tip-header">
              <span>{currentChoice.icon}</span>
              <span>+{currentChoice.carbon.toLocaleString()} kg CO₂</span>
            </div>
            <p className="tip-text">💡 {currentChoice.tip}</p>
            <button className="next-btn" onClick={handleNext}>
              {current < QUESTIONS.length - 1 ? 'Next Question →' : 'See Results →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CarbonCalculator;
