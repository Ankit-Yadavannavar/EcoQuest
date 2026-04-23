import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGradeTier } from '../config';
import './EcoMemory.css';

const CARD_SETS = {
  elementary: [
    { id: 'tree', emoji: '🌳', fact: 'One tree can absorb 22kg of CO₂ per year!' },
    { id: 'water', emoji: '💧', fact: 'Only 3% of Earth\'s water is freshwater!' },
    { id: 'sun', emoji: '☀️', fact: 'Solar energy can power your entire home!' },
    { id: 'recycle', emoji: '♻️', fact: 'Recycling one can saves enough energy to run a TV for 3 hours!' },
    { id: 'flower', emoji: '🌸', fact: 'Bees pollinate 70% of the crops we eat!' },
    { id: 'earth', emoji: '🌍', fact: 'Earth is 4.5 billion years old!' },
  ],
  middle: [
    { id: 'wind', emoji: '🌬️', fact: 'Wind turbines can generate electricity for 25+ years!' },
    { id: 'coral', emoji: '🪸', fact: 'Coral reefs support 25% of all marine life!' },
    { id: 'ev', emoji: '🔋', fact: 'Electric cars produce zero direct emissions!' },
    { id: 'forest', emoji: '🌲', fact: 'Forests cover 31% of Earth\'s land area!' },
    { id: 'ocean', emoji: '🌊', fact: 'Oceans absorb 30% of human-made CO₂!' },
    { id: 'polar', emoji: '🐻‍❄️', fact: 'Arctic ice is shrinking 13% per decade!' },
    { id: 'compost', emoji: '🍂', fact: 'Composting reduces landfill waste by 30%!' },
    { id: 'solar', emoji: '🔆', fact: 'Solar panels last 25-30 years!' },
  ],
};

function EcoMemory() {
  const navigate = useNavigate();
  const grade = parseInt(localStorage.getItem('grade')) || 5;
  const tier = getGradeTier(grade);

  const cardSet = tier.key === 'elementary' ? CARD_SETS.elementary : CARD_SETS.middle;

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [showFact, setShowFact] = useState(null);
  const [gameWon, setGameWon] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    let interval;
    if (isRunning && !gameWon) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, gameWon]);

  const initGame = () => {
    const shuffled = [...cardSet, ...cardSet]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({ ...card, uniqueId: index }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setShowFact(null);
    setGameWon(false);
    setTimer(0);
    setIsRunning(false);
  };

  const handleCardClick = (index) => {
    if (!isRunning) setIsRunning(true);
    if (flipped.length === 2) return;
    if (flipped.includes(index)) return;
    if (matched.includes(cards[index].id)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].id === cards[second].id) {
        const newMatched = [...matched, cards[first].id];
        setMatched(newMatched);
        setShowFact(cards[first]);

        if (newMatched.length === cardSet.length) {
          setGameWon(true);
        }

        setTimeout(() => {
          setFlipped([]);
          setShowFact(null);
        }, 2000);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  const getStarRating = () => {
    const minMoves = cardSet.length;
    if (moves <= minMoves + 3) return 3;
    if (moves <= minMoves + 8) return 2;
    return 1;
  };

  if (gameWon) {
    const stars = getStarRating();
    return (
      <div className="eco-memory-complete">
        <div className="complete-card">
          <div className="celebration">🎉</div>
          <h1>Excellent Memory!</h1>
          <div className="stars">
            {'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </div>
          <div className="final-stats">
            <div className="stat"><span>{moves}</span><small>Moves</small></div>
            <div className="stat"><span>{timer}s</span><small>Time</small></div>
            <div className="stat"><span>{matched.length}</span><small>Pairs</small></div>
          </div>
          <div className="complete-actions">
            <button className="play-again-btn" onClick={initGame}>Play Again</button>
            <button className="back-btn" onClick={() => navigate('/games')}>Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="eco-memory-container">
      <div className="memory-header">
        <button className="back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🧩 Eco Memory Match</h1>
        <div className="memory-stats">
          <span>🎯 Moves: {moves}</span>
          <span>⏱️ {timer}s</span>
          <span>✅ {matched.length}/{cardSet.length}</span>
        </div>
      </div>

      {showFact && (
        <div className="fact-banner">
          <span className="fact-emoji">{showFact.emoji}</span>
          <span>{showFact.fact}</span>
        </div>
      )}

      <div className="cards-grid" style={{ gridTemplateColumns: `repeat(${cardSet.length <= 6 ? 4 : 4}, 1fr)` }}>
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(card.id);
          return (
            <div
              key={card.uniqueId}
              className={`memory-card ${isFlipped ? 'flipped' : ''} ${matched.includes(card.id) ? 'matched' : ''}`}
              onClick={() => handleCardClick(index)}
            >
              <div className="card-inner">
                <div className="card-front">🌿</div>
                <div className="card-back">{card.emoji}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EcoMemory;
