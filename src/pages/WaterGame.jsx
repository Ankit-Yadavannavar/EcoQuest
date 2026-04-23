import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getGradeTier } from "../config";
import "./WaterGame.css";

/* Grade-adaptive scenarios */
const SCENARIOS_EASY = [
  { situation: "You're brushing your teeth. What should you do?", options: ["Keep the tap running", "Turn off the tap", "Use a bucket"], correctAnswer: 1, waterSaved: 12, explanation: "Turning off the tap saves 12 liters per day!" },
  { situation: "Your family is washing the car. Which is best?", options: ["Use a running hose", "Use a bucket and sponge", "Take it to a car wash"], correctAnswer: 1, waterSaved: 150, explanation: "A bucket saves up to 150 liters compared to a hose!" },
  { situation: "You see a dripping tap. What do you do?", options: ["Ignore it", "Fix it immediately", "Put a bucket under it"], correctAnswer: 1, waterSaved: 20, explanation: "A dripping tap wastes 20 liters per day!" },
  { situation: "When should you water the garden?", options: ["At noon", "Early morning or evening", "Anytime"], correctAnswer: 1, waterSaved: 30, explanation: "Morning/evening watering reduces evaporation by 30 liters!" },
  { situation: "You're taking a shower.", options: ["20-minute shower", "5-minute shower", "Take a bath"], correctAnswer: 1, waterSaved: 75, explanation: "A 5-minute shower saves 75 liters vs a long shower!" }
];

const SCENARIOS_HARD = [
  { situation: "Your school wants to reduce water usage by 30%. What's the best approach?", options: ["Install low-flow fixtures in all bathrooms", "Put up awareness posters only", "Reduce cleaning frequency"], correctAnswer: 0, waterSaved: 5000, explanation: "Low-flow fixtures reduce water use by 30-50% with no behavior change needed!" },
  { situation: "A factory upstream is polluting the river. What's the most effective action?",options: ["File regulatory complaints","Organize a cleanup","Post on social media"], correctAnswer: 0, waterSaved: 100000, explanation: "Regulatory action creates legal obligations with enforceable penalties!" },
  { situation: "Your city faces a water shortage. Which policy would save the most water?", options: ["Mandatory rationing","Higher water prices","Voluntary conservation"], correctAnswer: 0, waterSaved: 50000, explanation: "Rationing ensures equitable reduction across all users!" },
  { situation: "A golf course uses 2 million liters/day. Best alternative?", options: ["Use recycled wastewater","Reduce watering days","Replace grass with artificial","Close the course"], correctAnswer: 0, waterSaved: 1500000, explanation: "Recycled water serves the same purpose without depleting freshwater!" },
  { situation: "Groundwater levels are dropping. What's the systemic solution?", options: ["Build rainwater harvesting systems","Dig deeper wells","Import water from other regions","Use desalination"], correctAnswer: 0, waterSaved: 200000, explanation: "Rainwater harvesting recharges aquifers naturally and is sustainable!" }
];

function WaterGame() {
  const navigate = useNavigate();
  const grade = parseInt(localStorage.getItem('grade')) || 5;
  const tier = getGradeTier(grade);
  const isAdvanced = tier.key === 'high' || tier.key === 'puc';
  const scenarios = isAdvanced ? SCENARIOS_HARD : SCENARIOS_EASY;

  const [currentScenario, setCurrentScenario] = useState(0);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);

  const handleOptionClick = (optionIndex) => {
    if (showExplanation) return;
    setSelectedOption(optionIndex);
    setShowExplanation(true);
    if (optionIndex === scenarios[currentScenario].correctAnswer) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      setShowExplanation(false);
      setSelectedOption(null);
    } else {
      setGameComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentScenario(0);
    setScore(0);
    setShowExplanation(false);
    setSelectedOption(null);
    setGameComplete(false);
  };

  const calculateWaterSaved = () => Math.round((score / (scenarios.length * 10)) * 287);

  if (gameComplete) {
    const waterSaved = calculateWaterSaved();
    return (
      <div className="water-game-complete">
        <div className="complete-card">
          <div className="result-icon">🌊</div>
          <h1>Game Complete!</h1>
          <div className="final-score">
            <h2>{score}/{scenarios.length * 10}</h2>
            <div className="water-saved">
              <h3>💧 You saved {waterSaved} liters!</h3>
              <p>That's enough to fill {Math.round(waterSaved / 10)} buckets!</p>
            </div>
          </div>
          <div className="game-actions">
            <button className="play-again-btn" onClick={handleRestart}>Play Again</button>
            <button className="nav-btn" onClick={() => navigate("/games")}>Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  const scenario = scenarios[currentScenario];
  const isCorrect = selectedOption === scenario.correctAnswer;

  return (
    <div className="water-game-container">
      <div className="game-header">
        <button className="back-btn" onClick={() => navigate("/games")}>← Back</button>
        <h1>🌊 Water Conservation {isAdvanced ? 'Challenge' : 'Heroes'}</h1>
        <div className="game-info">
          <span>Scenario {currentScenario + 1}/{scenarios.length}</span>
          <span>Score: {score}</span>
        </div>
      </div>

      <div className="scenario-card">
        <h2>{scenario.situation}</h2>
        <div className="options-container">
          {scenario.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${
                selectedOption === index ? (isCorrect ? "correct" : "incorrect") : ""
              } ${showExplanation && index === scenario.correctAnswer ? "correct" : ""}`}
              onClick={() => handleOptionClick(index)}
              disabled={showExplanation}
            >
              {option}
            </button>
          ))}
        </div>

        {showExplanation && (
          <div className={`explanation ${isCorrect ? "success" : "error"}`}>
            <h3>{isCorrect ? "✅ Correct!" : "❌ Not quite!"}</h3>
            <p>{scenario.explanation}</p>
            {isCorrect && <p className="water-info">💧 Water saved: {scenario.waterSaved} liters/day</p>}
            <button className="next-btn" onClick={handleNext}>
              {currentScenario < scenarios.length - 1 ? "Next Scenario →" : "See Results →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default WaterGame;
