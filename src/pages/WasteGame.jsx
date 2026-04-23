import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from "../config";
import './WasteGame.css';

function WasteGame() {
  const navigate = useNavigate();

  // Game state
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [gameCompleted, setGameCompleted] = useState(false);

  // Items with their correct bin types
  const [items, setItems] = useState([
    { id: 1, name: 'Plastic Bottle', icon: '🍾', type: 'recyclable', placed: false },
    { id: 2, name: 'Paper', icon: '📄', type: 'recyclable', placed: false },
    { id: 3, name: 'Banana Peel', icon: '🍌', type: 'organic', placed: false },
    { id: 4, name: 'Battery', icon: '🔋', type: 'hazardous', placed: false }
  ]);

  // Currently dragged item
  const [draggedItem, setDraggedItem] = useState(null);

  /**
   * Handle drag start
   * Store which item is being dragged
   */
  const handleDragStart = (item) => {
    setDraggedItem(item);
    setFeedback(''); // Clear previous feedback
  };

  /**
   * Handle drag over
   * Prevent default to allow drop
   */
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  /**
   * Handle drop
   * Check if item is dropped in correct bin
   */
  const handleDrop = (binType) => {
    if (!draggedItem) return;

    // Check if item matches bin type
    if (draggedItem.type === binType) {
      // Correct placement
      setScore(score + 10);
      setFeedback(`✅ Correct! ${draggedItem.name} goes in ${binType} bin!`);
      
      // Mark item as placed
      setItems(items.map(item => 
        item.id === draggedItem.id ? { ...item, placed: true } : item
      ));

      // Check if all items are placed
      const allPlaced = items.every(item => 
        item.id === draggedItem.id || item.placed
      );
      if (allPlaced) {
        const finalScore = score + 10;
        setGameCompleted(true);
        saveScore(finalScore);
      }
    } else {
      // Wrong placement
      setFeedback(`❌ Wrong! ${draggedItem.name} doesn't go in ${binType} bin. Try again!`);
    }

    setDraggedItem(null);
  };

  /**
   * Save score to backend
   */
  const saveScore = async (finalScore) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/game-progress`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          points: finalScore,
          badges: ['♻️Waste Master'],
          gamesCompleted: true
        })
      });
      
      if (response.ok) {
        setFeedback('🎉 Score saved to your profile!');
      }
    } catch (error) {
      console.error('Error saving score:', error);
    }
  };

  /**
   * Reset game
   */
  const handleReset = () => {
    setScore(0);
    setFeedback('');
    setGameCompleted(false);
    setItems(items.map(item => ({ ...item, placed: false })));
  };

  return (
    <div className="waste-game-container">
      {/* Header */}
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate('/games')}>
          ← Back
        </button>
        <h1>♻️ Waste Segregation Game</h1>
        <div className="score">Score: {score}</div>
      </div>

      {/* Instructions */}
      <div className="instructions">
        <p>Drag each item to the correct bin!</p>
      </div>

      {/* Feedback Message */}
      {feedback && (
        <div className={`feedback ${feedback.includes('✅') ? 'success' : 'error'}`}>
          {feedback}
        </div>
      )}

      {/* Game Completed Message */}
      {gameCompleted && (
        <div className="game-completed">
          <h2>🎉 Game Completed!</h2>
          <p>Final Score: {score}</p>
          <button className="reset-btn" onClick={handleReset}>
            Play Again
          </button>
        </div>
      )}

      {/* Game Area */}
      {!gameCompleted && (
        <div className="game-area">
          {/* Draggable Items */}
          <div className="items-section">
            <h3>Items to Sort:</h3>
            <div className="items-container">
              {items.map(item => (
                !item.placed && (
                  <div
                    key={item.id}
                    className="draggable-item"
                    draggable
                    onDragStart={() => handleDragStart(item)}
                  >
                    <span className="item-icon">{item.icon}</span>
                    <span className="item-name">{item.name}</span>
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Drop Bins */}
          <div className="bins-section">
            <h3>Bins:</h3>
            <div className="bins-container">
              {/* Recyclable Bin */}
              <div
                className="bin recyclable-bin"
                onDragOver={handleDragOver}
                onDrop={() => handleDrop('recyclable')}
              >
                <div className="bin-icon">♻️</div>
                <div className="bin-label">Recyclable</div>
                <div className="bin-hint">Plastic, Paper, Glass</div>
              </div>

              {/* Organic Bin */}
              <div
                className="bin organic-bin"
                onDragOver={handleDragOver}
                onDrop={() => handleDrop('organic')}
              >
                <div className="bin-icon">🌱</div>
                <div className="bin-label">Organic</div>
                <div className="bin-hint">Food Waste, Plants</div>
              </div>

              {/* Hazardous Bin */}
              <div
                className="bin hazardous-bin"
                onDragOver={handleDragOver}
                onDrop={() => handleDrop('hazardous')}
              >
                <div className="bin-icon">⚠️</div>
                <div className="bin-label">Hazardous</div>
                <div className="bin-hint">Batteries, Chemicals</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WasteGame;
