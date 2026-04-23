import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EcoQuizWheel.css';

const CATEGORIES = [
  { name: 'Water', color: '#3b82f6', emoji: '💧' },
  { name: 'Air', color: '#8b5cf6', emoji: '🌬️' },
  { name: 'Land', color: '#10b981', emoji: '🌍' },
  { name: 'Energy', color: '#f59e0b', emoji: '⚡' },
  { name: 'Wildlife', color: '#ef4444', emoji: '🦁' },
  { name: 'Climate', color: '#06b6d4', emoji: '🌡️' },
];

const QUESTIONS = {
  Water: [
    { q: 'What percentage of Earth\'s water is freshwater?', options: ['3%', '10%', '25%', '50%'], answer: 0, fact: 'Only 3% of Earth\'s water is fresh, and most of it is locked in ice caps!' },
    { q: 'Which Indian river is the longest?', options: ['Yamuna', 'Ganga', 'Godavari', 'Krishna'], answer: 1, fact: 'The Ganga flows 2,525 km from the Himalayas to the Bay of Bengal!' },
    { q: 'How much water does a leaky faucet waste per day?', options: ['5 liters', '20 liters', '50 liters', '75 liters'], answer: 2, fact: 'A single leaky faucet can waste over 50 liters of water per day!' },
    { q: 'What is rainwater harvesting?', options: ['Filtering ocean water', 'Collecting rainwater for reuse', 'Pumping groundwater', 'Melting ice caps'], answer: 1, fact: 'Rainwater harvesting in Karnataka can save thousands of liters per year!' },
  ],
  Air: [
    { q: 'What gas makes up most of Earth\'s atmosphere?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'], answer: 2, fact: 'Nitrogen makes up 78% of our atmosphere, oxygen is only 21%!' },
    { q: 'Which gas do trees absorb from the air?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Methane'], answer: 2, fact: 'Trees absorb CO₂ and release oxygen — one tree produces oxygen for 2 people!' },
    { q: 'What is the main cause of air pollution in cities?', options: ['Farming', 'Vehicle emissions', 'Ocean waves', 'Solar panels'], answer: 1, fact: 'Transport accounts for 25% of urban air pollution in India!' },
    { q: 'What is the AQI?', options: ['Air Quality Index', 'Atmospheric Quality Indicator', 'Air Quantity Index', 'Aerial Quality Info'], answer: 0, fact: 'AQI above 200 is considered "very unhealthy" for everyone!' },
  ],
  Land: [
    { q: 'What percentage of Earth\'s surface is covered by forests?', options: ['10%', '21%', '31%', '45%'], answer: 2, fact: 'Forests cover 31% of Earth\'s land area and are home to 80% of all species!' },
    { q: 'What is composting?', options: ['Burning waste', 'Decomposing organic matter', 'Recycling plastic', 'Mining soil'], answer: 1, fact: 'Composting can reduce household waste by 30% and creates rich soil!' },
    { q: 'What is the Western Ghats in Karnataka known for?', options: ['Deserts', 'Biodiversity hotspot', 'Oil reserves', 'Glaciers'], answer: 1, fact: 'The Western Ghats is one of 36 global biodiversity hotspots!' },
    { q: 'What is soil erosion?', options: ['Soil getting richer', 'Top soil being washed away', 'Soil turning to sand', 'Soil absorbing water'], answer: 1, fact: 'We lose 24 billion tons of fertile soil annually worldwide!' },
  ],
  Energy: [
    { q: 'Which is a renewable energy source?', options: ['Coal', 'Natural Gas', 'Solar', 'Petroleum'], answer: 2, fact: 'Solar energy can be captured even on cloudy days — panels work with light, not heat!' },
    { q: 'What does LED stand for?', options: ['Light Emitting Diode', 'Low Energy Device', 'Light Electric Display', 'Laser Emission Device'], answer: 0, fact: 'LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs!' },
    { q: 'Which state in India produces the most wind energy?', options: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Goa'], answer: 1, fact: 'Karnataka is the 2nd largest wind energy producer in India!' },
    { q: 'What is the unit of electricity?', options: ['Watt', 'Kilowatt-hour', 'Volt', 'Ampere'], answer: 1, fact: 'An average Indian household uses about 90 kWh of electricity per month!' },
  ],
  Wildlife: [
    { q: 'Which is Karnataka\'s state animal?', options: ['Tiger', 'Elephant', 'Leopard', 'Gaur'], answer: 1, fact: 'Karnataka has the highest number of elephants in India — over 6,000!' },
    { q: 'What is a food web?', options: ['A spider web', 'Network of food chains', 'A fishing net', 'A food recipe'], answer: 1, fact: 'Food webs show how all organisms in an ecosystem are interconnected!' },
    { q: 'Why are bees important?', options: ['They make honey', 'They pollinate crops', 'They eat pests', 'All of the above'], answer: 3, fact: 'Bees pollinate 75% of the world\'s flowering plants and 35% of food crops!' },
    { q: 'What is an endangered species?', options: ['A very common species', 'A species at risk of extinction', 'A new species', 'A migrating species'], answer: 1, fact: 'Over 40,000 species are currently threatened with extinction worldwide!' },
  ],
  Climate: [
    { q: 'What is global warming?', options: ['Earth cooling down', 'Earth heating up due to greenhouse gases', 'Seasons changing', 'Oceans evaporating'], answer: 1, fact: 'Earth\'s average temperature has risen by 1.1°C since pre-industrial times!' },
    { q: 'What is the greenhouse effect?', options: ['Plants in a greenhouse', 'Gases trapping heat in atmosphere', 'Green-colored rain', 'Solar panels heating'], answer: 1, fact: 'Without the natural greenhouse effect, Earth would be -18°C — too cold for life!' },
    { q: 'Which gas is the main greenhouse gas from human activity?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Helium'], answer: 2, fact: 'CO₂ levels are now 50% higher than before the industrial revolution!' },
    { q: 'What causes sea levels to rise?', options: ['More rain', 'Melting ice and thermal expansion', 'Volcanoes', 'Earthquakes'], answer: 1, fact: 'Sea levels have risen 20cm in the last century and are accelerating!' },
  ],
};

function EcoQuizWheel() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [usedQuestions, setUsedQuestions] = useState({});
  const totalQuestions = 8;

  // Draw the wheel
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const center = size / 2;
    const radius = center - 10;
    const segments = CATEGORIES.length;
    const arc = (2 * Math.PI) / segments;

    ctx.clearRect(0, 0, size, size);

    CATEGORIES.forEach((cat, i) => {
      const startAngle = i * arc + (rotation * Math.PI) / 180;
      const endAngle = startAngle + arc;

      // Draw segment
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = cat.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(startAngle + arc / 2);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Segoe UI';
      ctx.textAlign = 'center';
      ctx.fillText(cat.emoji, radius * 0.6, 5);
      ctx.font = '11px Segoe UI';
      ctx.fillText(cat.name, radius * 0.38, 5);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(center, center, 28, 0, 2 * Math.PI);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 12px Segoe UI';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SPIN', center, center);
  }, [rotation]);

  const spinWheel = () => {
    if (spinning || gameOver) return;
    setSpinning(true);
    setSelectedCategory(null);
    setCurrentQuestion(null);
    setSelectedAnswer(null);
    setShowResult(false);

    const spins = 3 + Math.random() * 3;
    const targetDeg = spins * 360 + Math.random() * 360;
    const duration = 3000;
    const startTime = Date.now();
    const startRot = rotation;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentRot = startRot + targetDeg * eased;
      setRotation(currentRot);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        const finalAngle = ((currentRot % 360) + 360) % 360;
        const segmentSize = 360 / CATEGORIES.length;
        const index = Math.floor(((360 - finalAngle + segmentSize / 2) % 360) / segmentSize) % CATEGORIES.length;
        const cat = CATEGORIES[index];
        setSelectedCategory(cat);

        // Pick a question not yet used
        const catQuestions = QUESTIONS[cat.name];
        const used = usedQuestions[cat.name] || [];
        const available = catQuestions.filter((_, i) => !used.includes(i));
        if (available.length === 0) {
          // Reset used for this category
          setUsedQuestions(prev => ({ ...prev, [cat.name]: [] }));
          setCurrentQuestion({ ...catQuestions[0], index: 0 });
        } else {
          const randomIdx = Math.floor(Math.random() * available.length);
          const originalIdx = catQuestions.indexOf(available[randomIdx]);
          setCurrentQuestion({ ...available[randomIdx], index: originalIdx });
        }
      }
    };

    requestAnimationFrame(animate);
  };

  const handleAnswer = (answerIdx) => {
    if (showResult) return;
    setSelectedAnswer(answerIdx);
    setShowResult(true);
    setQuestionsAnswered(prev => prev + 1);

    if (answerIdx === currentQuestion.answer) {
      setScore(prev => prev + 15);
      setCorrectCount(prev => prev + 1);
    }

    setUsedQuestions(prev => ({
      ...prev,
      [selectedCategory.name]: [...(prev[selectedCategory.name] || []), currentQuestion.index]
    }));

    if (questionsAnswered + 1 >= totalQuestions) {
      setTimeout(() => setGameOver(true), 2500);
    }
  };

  const getStars = () => {
    const pct = (correctCount / totalQuestions) * 100;
    if (pct >= 80) return 3;
    if (pct >= 50) return 2;
    return 1;
  };

  if (gameOver) {
    const stars = getStars();
    return (
      <div className="quiz-wheel-container">
        <div className="qw-complete">
          <div className="qw-complete-icon">🏆</div>
          <h1>Quiz Complete!</h1>
          <div className="qw-stars">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</div>
          <div className="qw-final-stats">
            <div className="qw-stat"><span>{score}</span><small>Points</small></div>
            <div className="qw-stat"><span>{correctCount}/{totalQuestions}</span><small>Correct</small></div>
            <div className="qw-stat"><span>{Math.round((correctCount/totalQuestions)*100)}%</span><small>Accuracy</small></div>
          </div>
          <div className="qw-complete-actions">
            <button className="qw-btn-primary" onClick={() => { setGameOver(false); setScore(0); setCorrectCount(0); setQuestionsAnswered(0); setUsedQuestions({}); setSelectedCategory(null); setCurrentQuestion(null); }}>
              🔄 Play Again
            </button>
            <button className="qw-btn-secondary" onClick={() => navigate('/games')}>← Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-wheel-container">
      <div className="qw-header">
        <button className="qw-back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🎡 Eco Quiz Wheel</h1>
        <div className="qw-stats">
          <span className="qw-score">⭐ {score}</span>
          <span className="qw-progress">{questionsAnswered}/{totalQuestions}</span>
        </div>
      </div>

      <div className="qw-game-layout">
        {/* Wheel Section */}
        <div className="qw-wheel-section">
          <div className="qw-wheel-wrapper">
            <div className="qw-pointer">▼</div>
            <canvas
              ref={canvasRef}
              width={280}
              height={280}
              className={`qw-canvas ${spinning ? 'spinning' : ''}`}
              onClick={spinWheel}
            />
          </div>
          {!selectedCategory && !spinning && (
            <button className="qw-spin-btn" onClick={spinWheel}>
              🎰 Spin the Wheel!
            </button>
          )}
          {selectedCategory && !currentQuestion && (
            <div className="qw-category-badge" style={{ background: selectedCategory.color }}>
              {selectedCategory.emoji} {selectedCategory.name}
            </div>
          )}
        </div>

        {/* Question Section */}
        {currentQuestion && (
          <div className="qw-question-section" style={{ borderColor: selectedCategory.color + '66' }}>
            <div className="qw-category-tag" style={{ background: selectedCategory.color }}>
              {selectedCategory.emoji} {selectedCategory.name}
            </div>
            <h2 className="qw-question">{currentQuestion.q}</h2>
            <div className="qw-options">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  className={`qw-option ${
                    showResult
                      ? idx === currentQuestion.answer
                        ? 'correct'
                        : idx === selectedAnswer
                        ? 'wrong'
                        : ''
                      : selectedAnswer === idx ? 'selected' : ''
                  }`}
                  onClick={() => handleAnswer(idx)}
                  disabled={showResult}
                >
                  <span className="qw-option-letter">{String.fromCharCode(65 + idx)}</span>
                  {option}
                </button>
              ))}
            </div>
            {showResult && (
              <div className={`qw-result ${selectedAnswer === currentQuestion.answer ? 'qw-correct' : 'qw-wrong'}`}>
                <p className="qw-result-text">
                  {selectedAnswer === currentQuestion.answer ? '✅ Correct!' : '❌ Wrong!'}
                </p>
                <p className="qw-fact">{currentQuestion.fact}</p>
                {questionsAnswered < totalQuestions && (
                  <button className="qw-btn-primary" onClick={spinWheel}>
                    Spin Again →
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default EcoQuizWheel;
