import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './EcoSnakeGame.css';

const GRID_SIZE = 20;
const CELL_SIZE = 25;
const INITIAL_SPEED = 180;

const ECO_ITEMS = [
  { emoji: '🌳', name: 'Plant a Tree', fact: 'One tree absorbs 22 kg of CO₂ per year!', points: 10 },
  { emoji: '☀️', name: 'Solar Panel', fact: 'Solar panels can last 25-30 years!', points: 15 },
  { emoji: '💧', name: 'Clean Water', fact: 'Water conservation saves 50+ liters daily!', points: 10 },
  { emoji: '🔋', name: 'Green Battery', fact: 'Recycling batteries prevents soil contamination!', points: 15 },
  { emoji: '🌱', name: 'Seedling', fact: 'India plants 66 million trees in 12 hours — world record!', points: 10 },
  { emoji: '♻️', name: 'Recycle', fact: 'Recycling one ton of paper saves 17 trees!', points: 20 },
  { emoji: '🌿', name: 'Herb Garden', fact: 'Home gardens reduce your carbon footprint by 20%!', points: 10 },
  { emoji: '🚲', name: 'Bicycle', fact: 'Cycling saves 240g of CO₂ per kilometer!', points: 15 },
];

const POLLUTION_ITEMS = [
  { emoji: '🏭', name: 'Factory Smoke' },
  { emoji: '🛢️', name: 'Oil Spill' },
  { emoji: '🥤', name: 'Plastic Cup' },
  { emoji: '🚬', name: 'Cigarette Butt' },
  { emoji: '💀', name: 'Toxic Waste' },
];

function EcoSnakeGame() {
  const navigate = useNavigate();
  const gameLoopRef = useRef(null);
  const directionRef = useRef({ x: 1, y: 0 });

  const [snake, setSnake] = useState([{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }]);
  const [food, setFood] = useState(null);
  const [pollutions, setPollutions] = useState([]);
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('ready'); // ready, playing, paused, over
  const [currentFact, setCurrentFact] = useState(null);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [itemsCollected, setItemsCollected] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('ecoSnakeHigh')) || 0);

  const getRandomPosition = useCallback((exclude = []) => {
    let pos;
    do {
      pos = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (exclude.some(p => p.x === pos.x && p.y === pos.y));
    return pos;
  }, []);

  const spawnFood = useCallback((snakeBody) => {
    const item = ECO_ITEMS[Math.floor(Math.random() * ECO_ITEMS.length)];
    const pos = getRandomPosition(snakeBody);
    setFood({ ...pos, ...item });
  }, [getRandomPosition]);

  const spawnPollutions = useCallback((snakeBody, foodPos) => {
    const count = Math.min(3 + Math.floor(itemsCollected / 3), 8);
    const newPollutions = [];
    const exclude = [...snakeBody, foodPos, ...newPollutions];
    for (let i = 0; i < count; i++) {
      const item = POLLUTION_ITEMS[Math.floor(Math.random() * POLLUTION_ITEMS.length)];
      const pos = getRandomPosition(exclude);
      newPollutions.push({ ...pos, ...item });
      exclude.push(pos);
    }
    setPollutions(newPollutions);
  }, [getRandomPosition, itemsCollected]);

  const startGame = () => {
    const initialSnake = [{ x: 5, y: 10 }, { x: 4, y: 10 }, { x: 3, y: 10 }];
    setSnake(initialSnake);
    setDirection({ x: 1, y: 0 });
    directionRef.current = { x: 1, y: 0 };
    setScore(0);
    setItemsCollected(0);
    setSpeed(INITIAL_SPEED);
    setCurrentFact(null);
    setGameState('playing');
    spawnFood(initialSnake);
    spawnPollutions(initialSnake, null);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing' && gameState !== 'ready') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          if (directionRef.current.y !== 1) {
            directionRef.current = { x: 0, y: -1 };
            setDirection({ x: 0, y: -1 });
          }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          if (directionRef.current.y !== -1) {
            directionRef.current = { x: 0, y: 1 };
            setDirection({ x: 0, y: 1 });
          }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          if (directionRef.current.x !== 1) {
            directionRef.current = { x: -1, y: 0 };
            setDirection({ x: -1, y: 0 });
          }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          if (directionRef.current.x !== -1) {
            directionRef.current = { x: 1, y: 0 };
            setDirection({ x: 1, y: 0 });
          }
          break;
        case ' ':
          e.preventDefault();
          if (gameState === 'ready') startGame();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    gameLoopRef.current = setInterval(() => {
      setSnake(prevSnake => {
        const head = {
          x: (prevSnake[0].x + directionRef.current.x + GRID_SIZE) % GRID_SIZE,
          y: (prevSnake[0].y + directionRef.current.y + GRID_SIZE) % GRID_SIZE
        };

        // Check self collision
        if (prevSnake.some(seg => seg.x === head.x && seg.y === head.y)) {
          clearInterval(gameLoopRef.current);
          setGameState('over');
          setScore(prev => {
            if (prev > highScore) {
              setHighScore(prev);
              localStorage.setItem('ecoSnakeHigh', prev.toString());
            }
            return prev;
          });
          return prevSnake;
        }

        // Check pollution collision
        const hitPollution = pollutions.find(p => p.x === head.x && p.y === head.y);
        if (hitPollution) {
          clearInterval(gameLoopRef.current);
          setGameState('over');
          setCurrentFact(`💀 Hit ${hitPollution.name}! Pollution is dangerous!`);
          setScore(prev => {
            if (prev > highScore) {
              setHighScore(prev);
              localStorage.setItem('ecoSnakeHigh', prev.toString());
            }
            return prev;
          });
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Check food collision
        if (food && head.x === food.x && head.y === food.y) {
          setScore(prev => prev + food.points);
          setCurrentFact(`${food.emoji} ${food.fact}`);
          setItemsCollected(prev => {
            const newCount = prev + 1;
            if (newCount % 3 === 0) {
              setSpeed(prev => Math.max(80, prev - 15));
            }
            return newCount;
          });

          setTimeout(() => setCurrentFact(null), 3000);

          // Spawn new food & pollutions
          spawnFood(newSnake);
          spawnPollutions(newSnake, food);

          return newSnake; // Don't remove tail (snake grows)
        }

        newSnake.pop(); // Remove tail
        return newSnake;
      });
    }, speed);

    return () => clearInterval(gameLoopRef.current);
  }, [gameState, food, pollutions, speed, highScore, spawnFood, spawnPollutions]);

  // Touch controls
  const handleTouchControl = (dir) => {
    if (gameState !== 'playing') return;
    if (dir === 'up' && directionRef.current.y !== 1) { directionRef.current = { x: 0, y: -1 }; setDirection({ x: 0, y: -1 }); }
    if (dir === 'down' && directionRef.current.y !== -1) { directionRef.current = { x: 0, y: 1 }; setDirection({ x: 0, y: 1 }); }
    if (dir === 'left' && directionRef.current.x !== 1) { directionRef.current = { x: -1, y: 0 }; setDirection({ x: -1, y: 0 }); }
    if (dir === 'right' && directionRef.current.x !== -1) { directionRef.current = { x: 1, y: 0 }; setDirection({ x: 1, y: 0 }); }
  };

  return (
    <div className="eco-snake-container">
      <div className="es-header">
        <button className="es-back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🐍 Eco Snake Adventure</h1>
        <div className="es-stats">
          <span className="es-score">⭐ {score}</span>
          <span className="es-items">🌿 {itemsCollected}</span>
          <span className="es-high">🏆 {highScore}</span>
        </div>
      </div>

      {currentFact && (
        <div className="es-fact-banner">{currentFact}</div>
      )}

      <div className="es-game-wrapper">
        <div className="es-grid" style={{ width: GRID_SIZE * CELL_SIZE, height: GRID_SIZE * CELL_SIZE }}>
          {/* Snake */}
          {snake.map((seg, i) => (
            <div
              key={i}
              className={`es-cell es-snake ${i === 0 ? 'es-head' : ''}`}
              style={{
                left: seg.x * CELL_SIZE,
                top: seg.y * CELL_SIZE,
                width: CELL_SIZE - 2,
                height: CELL_SIZE - 2,
                opacity: 1 - (i / snake.length) * 0.4,
              }}
            >
              {i === 0 ? '🌿' : ''}
            </div>
          ))}

          {/* Food */}
          {food && (
            <div
              className="es-cell es-food"
              style={{ left: food.x * CELL_SIZE, top: food.y * CELL_SIZE, width: CELL_SIZE - 2, height: CELL_SIZE - 2 }}
            >
              {food.emoji}
            </div>
          )}

          {/* Pollution */}
          {pollutions.map((p, i) => (
            <div
              key={`p-${i}`}
              className="es-cell es-pollution"
              style={{ left: p.x * CELL_SIZE, top: p.y * CELL_SIZE, width: CELL_SIZE - 2, height: CELL_SIZE - 2 }}
            >
              {p.emoji}
            </div>
          ))}

          {/* Overlays */}
          {gameState === 'ready' && (
            <div className="es-overlay">
              <div className="es-overlay-content">
                <h2>🐍 Eco Snake Adventure</h2>
                <p>Collect 🌳☀️💧 eco-items<br />Avoid 🏭🛢️ pollution!</p>
                <p className="es-controls">Arrow keys or WASD to move</p>
                <button className="es-start-btn" onClick={startGame}>▶ Start Game</button>
              </div>
            </div>
          )}

          {gameState === 'over' && (
            <div className="es-overlay es-game-over">
              <div className="es-overlay-content">
                <h2>Game Over!</h2>
                <div className="es-over-stats">
                  <div><span>{score}</span><small>Score</small></div>
                  <div><span>{itemsCollected}</span><small>Items</small></div>
                  <div><span>{snake.length}</span><small>Length</small></div>
                </div>
                {score >= highScore && score > 0 && <p className="es-new-high">🎉 New High Score!</p>}
                <div className="es-over-actions">
                  <button className="es-start-btn" onClick={startGame}>🔄 Play Again</button>
                  <button className="es-back-btn" onClick={() => navigate('/games')}>← Games</button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="es-touch-controls">
          <button className="es-touch-btn es-up" onClick={() => handleTouchControl('up')}>▲</button>
          <div className="es-touch-row">
            <button className="es-touch-btn es-left" onClick={() => handleTouchControl('left')}>◄</button>
            <button className="es-touch-btn es-right" onClick={() => handleTouchControl('right')}>►</button>
          </div>
          <button className="es-touch-btn es-down" onClick={() => handleTouchControl('down')}>▼</button>
        </div>
      </div>

      <div className="es-legend">
        <span>🌳☀️💧 Collect eco-items</span>
        <span>🏭🛢️🥤 Avoid pollution</span>
        <span>🎹 Arrow keys / WASD</span>
      </div>
    </div>
  );
}

export default EcoSnakeGame;
