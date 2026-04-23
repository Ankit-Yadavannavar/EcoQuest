import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './EcoWordScramble.css';

const WORD_SETS = {
  easy: [
    { word: 'TREE', hint: 'It gives us oxygen and shade', fact: '🌳 A single tree can absorb 22 kg of CO₂ per year!' },
    { word: 'RAIN', hint: 'Water falling from clouds', fact: '🌧️ Rainwater harvesting can save 5000+ liters per year!' },
    { word: 'SOIL', hint: 'Plants grow in this', fact: '🌱 Healthy soil can store huge amounts of carbon!' },
    { word: 'WIND', hint: 'Moving air that can generate power', fact: '💨 Wind energy is one of the fastest growing energy sources!' },
    { word: 'POND', hint: 'A small body of water', fact: '🐸 Ponds support incredible biodiversity including frogs and fish!' },
    { word: 'SEED', hint: 'A plant starts from this tiny thing', fact: '🌰 Some seeds can survive for hundreds of years!' },
    { word: 'LEAF', hint: 'Green part of a plant', fact: '🍃 Leaves convert sunlight into food through photosynthesis!' },
    { word: 'NEST', hint: 'A bird builds this for its babies', fact: '🪺 Some birds travel 70,000 km to find the perfect nesting spot!' },
    { word: 'FROG', hint: 'An amphibian that says ribbit', fact: '🐸 Frogs absorb water through their skin — they never drink!' },
    { word: 'LAKE', hint: 'A large body of fresh water', fact: '🏞️ Lakes hold 87% of Earth\'s surface freshwater!' },
  ],
  medium: [
    { word: 'FOREST', hint: 'Lots of trees growing together', fact: '🌲 Forests cover 31% of Earth\'s land and are home to 80% of land species!' },
    { word: 'OCEAN', hint: 'The biggest body of salt water', fact: '🌊 Oceans produce over 50% of the world\'s oxygen!' },
    { word: 'SOLAR', hint: 'Energy from the sun', fact: '☀️ In just one hour, the sun provides enough energy for Earth for a year!' },
    { word: 'CORAL', hint: 'Underwater structure that looks like rock', fact: '🪸 Coral reefs are called the rainforests of the sea!' },
    { word: 'FLORA', hint: 'The plant life of a region', fact: '🌻 India has over 45,000 plant species — one of the richest in the world!' },
    { word: 'OZONE', hint: 'Layer protecting us from UV rays', fact: '🛡️ The ozone layer blocks 97-99% of the sun\'s harmful UV radiation!' },
    { word: 'RIVER', hint: 'Flowing water from mountains to sea', fact: '🏞️ Rivers carry nutrients that support life for millions!' },
    { word: 'BIOME', hint: 'A large area with similar climate and life', fact: '🗺️ Earth has 5 major biomes: forest, desert, grassland, aquatic, and tundra!' },
  ]
};

function scrambleWord(word) {
  const arr = word.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure scrambled != original
  if (arr.join('') === word) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

function EcoWordScramble() {
  const navigate = useNavigate();
  const grade = parseInt(localStorage.getItem('grade')) || 5;
  const difficulty = grade <= 6 ? 'easy' : 'medium';
  const wordSet = WORD_SETS[difficulty];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrambled, setScrambled] = useState([]);
  const [userAnswer, setUserAnswer] = useState([]);
  const [availableLetters, setAvailableLetters] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [showFact, setShowFact] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [shake, setShake] = useState(false);
  const [totalWords] = useState(Math.min(8, wordSet.length));

  const currentWord = wordSet[currentIndex];

  const initWord = useCallback(() => {
    const s = scrambleWord(currentWord.word);
    setScrambled(s);
    setAvailableLetters(s.map((letter, idx) => ({ letter, id: idx, used: false })));
    setUserAnswer([]);
    setShowHint(false);
    setShowFact(false);
    setIsCorrect(false);
    if (!isRunning) setIsRunning(true);
  }, [currentIndex, currentWord]);

  useEffect(() => {
    initWord();
  }, [initWord]);

  useEffect(() => {
    let interval;
    if (isRunning && !gameOver) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, gameOver]);

  const handleLetterClick = (letterObj) => {
    if (letterObj.used || isCorrect) return;

    const newAnswer = [...userAnswer, letterObj];
    setUserAnswer(newAnswer);
    setAvailableLetters(prev =>
      prev.map(l => l.id === letterObj.id ? { ...l, used: true } : l)
    );

    // Check if complete
    if (newAnswer.length === currentWord.word.length) {
      const guess = newAnswer.map(l => l.letter).join('');
      if (guess === currentWord.word) {
        setIsCorrect(true);
        setShowFact(true);
        const bonus = showHint ? 5 : 10;
        setScore(prev => prev + bonus + (streak >= 2 ? 5 : 0));
        setStreak(prev => prev + 1);
      } else {
        setShake(true);
        setTimeout(() => {
          setShake(false);
          setUserAnswer([]);
          setAvailableLetters(prev => prev.map(l => ({ ...l, used: false })));
        }, 600);
        setStreak(0);
      }
    }
  };

  const handleRemoveLetter = (index) => {
    if (isCorrect) return;
    const removed = userAnswer[index];
    const newAnswer = userAnswer.filter((_, i) => i !== index);
    setUserAnswer(newAnswer);
    setAvailableLetters(prev =>
      prev.map(l => l.id === removed.id ? { ...l, used: false } : l)
    );
  };

  const handleNext = () => {
    if (currentIndex + 1 >= totalWords) {
      setGameOver(true);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setTimer(0);
    setGameOver(false);
    setIsRunning(false);
  };

  const getStars = () => {
    const maxScore = totalWords * 15;
    const pct = (score / maxScore) * 100;
    if (pct >= 80) return 3;
    if (pct >= 50) return 2;
    return 1;
  };

  if (gameOver) {
    const stars = getStars();
    return (
      <div className="word-scramble-container">
        <div className="ws-complete">
          <div className="ws-complete-icon">🎉</div>
          <h1>Amazing Job!</h1>
          <div className="ws-stars">
            {'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </div>
          <div className="ws-final-stats">
            <div className="ws-stat"><span>{score}</span><small>Points</small></div>
            <div className="ws-stat"><span>{totalWords}</span><small>Words</small></div>
            <div className="ws-stat"><span>{timer}s</span><small>Time</small></div>
          </div>
          <div className="ws-complete-actions">
            <button className="ws-btn-primary" onClick={handleRestart}>🔄 Play Again</button>
            <button className="ws-btn-secondary" onClick={() => navigate('/games')}>← Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="word-scramble-container">
      <div className="ws-header">
        <button className="ws-back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🔤 Eco Word Scramble</h1>
        <div className="ws-stats">
          <span className="ws-score">⭐ {score}</span>
          <span className="ws-timer">⏱️ {timer}s</span>
          <span className="ws-progress">{currentIndex + 1}/{totalWords}</span>
        </div>
      </div>

      {streak >= 2 && (
        <div className="ws-streak">🔥 {streak} word streak! +5 bonus!</div>
      )}

      <div className="ws-game-area">
        <div className="ws-progress-bar">
          <div className="ws-progress-fill" style={{ width: `${((currentIndex + 1) / totalWords) * 100}%` }} />
        </div>

        {/* Answer Slots */}
        <div className={`ws-answer-area ${shake ? 'shake' : ''} ${isCorrect ? 'correct' : ''}`}>
          {currentWord.word.split('').map((_, index) => (
            <div
              key={index}
              className={`ws-answer-slot ${userAnswer[index] ? 'filled' : ''}`}
              onClick={() => userAnswer[index] && handleRemoveLetter(index)}
            >
              {userAnswer[index]?.letter || ''}
            </div>
          ))}
        </div>

        {/* Scrambled Letters */}
        <div className="ws-letters-area">
          {availableLetters.map((letterObj) => (
            <button
              key={letterObj.id}
              className={`ws-letter-tile ${letterObj.used ? 'used' : ''}`}
              onClick={() => handleLetterClick(letterObj)}
              disabled={letterObj.used || isCorrect}
            >
              {letterObj.letter}
            </button>
          ))}
        </div>

        {/* Hint */}
        <button
          className="ws-hint-btn"
          onClick={() => setShowHint(true)}
          disabled={showHint || isCorrect}
        >
          {showHint ? `💡 ${currentWord.hint}` : '💡 Need a hint? (-5 pts)'}
        </button>

        {/* Eco Fact */}
        {showFact && (
          <div className="ws-fact-card">
            <div className="ws-fact-icon">🌿</div>
            <p>{currentWord.fact}</p>
            <button className="ws-btn-primary" onClick={handleNext}>
              {currentIndex + 1 >= totalWords ? '🏆 See Results' : 'Next Word →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default EcoWordScramble;
