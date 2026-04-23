import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PlantParadise.css";

function PlantParadise() {
  const navigate = useNavigate();

  const initialState = { health: 50, stage: "water", showExplanation: false, explanation: "", gameOver: false, success: false };
  const [health, setHealth] = useState(initialState.health);
  const [stage, setStage] = useState(initialState.stage);
  const [showExplanation, setShowExplanation] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [success, setSuccess] = useState(false);

  const choices = {
    water: {
      title: "💧 How much water will you give?",
      options: [
        { label: "Too much water (daily flooding)", effect: -20, explanation: "Overwatering drowns roots and causes root rot. Plants need oxygen in soil!" },
        { label: "Just right (moist soil)", effect: 25, explanation: "Perfect! Moist soil provides water without drowning roots. This is ideal for most plants." },
        { label: "Too little water (dry soil)", effect: -15, explanation: "Plants need water for photosynthesis and nutrient transport. Dry soil stresses the plant." }
      ]
    },
    sunlight: {
      title: "☀️ How much sunlight?",
      options: [
        { label: "Full sun all day", effect: -10, explanation: "Too much direct sun can burn leaves and dry out soil quickly. Most plants need some shade." },
        { label: "Partial sun (4-6 hours)", effect: 25, explanation: "Excellent! Partial sunlight provides energy for photosynthesis without burning leaves." },
        { label: "Full shade (no sun)", effect: -20, explanation: "Plants need sunlight for photosynthesis to make food. No sun means no energy!" }
      ]
    },
    soil: {
      title: "🌱 Which soil type?",
      options: [
        { label: "Clay soil (heavy, compact)", effect: -15, explanation: "Clay soil holds too much water and doesn't drain well. Roots can't breathe properly." },
        { label: "Loamy soil (balanced)", effect: 25, explanation: "Perfect! Loamy soil has good drainage, nutrients, and air pockets for healthy roots." },
        { label: "Sandy soil (loose, dry)", effect: -10, explanation: "Sandy soil drains too fast and doesn't hold nutrients well. Plants struggle to get food." }
      ]
    },
    fertilizer: {
      title: "🌿 How much fertilizer?",
      options: [
        { label: "Too much fertilizer", effect: -20, explanation: "Excess fertilizer burns roots and pollutes groundwater. More is not always better!" },
        { label: "Balanced amount", effect: 25, explanation: "Great! Balanced fertilizer provides nitrogen, phosphorus, and potassium for healthy growth." },
        { label: "No fertilizer", effect: -5, explanation: "Plants need nutrients to grow. While soil has some, fertilizer helps plants thrive." }
      ]
    }
  };

  const handleChoice = (option) => {
    const newHealth = Math.max(0, Math.min(100, health + option.effect));
    setHealth(newHealth);
    setExplanation(option.explanation);
    setShowExplanation(true);

    // Check game over conditions
    if (newHealth <= 0) {
      setGameOver(true);
      setSuccess(false);
    } else if (newHealth >= 100) {
      setGameOver(true);
      setSuccess(true);
    }
  };

  const handleNext = () => {
    setShowExplanation(false);
    
    const stages = ["water", "sunlight", "soil", "fertilizer"];
    const currentIndex = stages.indexOf(stage);
    
    if (currentIndex < stages.length - 1) {
      setStage(stages[currentIndex + 1]);
    } else if (health >= 100) {
      setGameOver(true);
      setSuccess(true);
    } else if (health > 0) {
      setGameOver(true);
      setSuccess(false);
    }
  };

  const getPlantEmoji = () => {
    if (health >= 80) return "🌳";
    if (health >= 60) return "🌿";
    if (health >= 40) return "🌱";
    if (health >= 20) return "🌾";
    return "🥀";
  };

  const getHealthColor = () => {
    if (health >= 70) return "#10b981";
    if (health >= 40) return "#f59e0b";
    return "#ef4444";
  };

  const handleRestart = () => {
    setHealth(50);
    setStage("water");
    setShowExplanation(false);
    setExplanation("");
    setGameOver(false);
    setSuccess(false);
  };

  if (gameOver) {
    return (
      <div className="plant-game-over">
        <div className="complete-card">
          <div className="result-icon">{success ? "🌳" : "🥀"}</div>
          <h1>{success ? "🎉 Success!" : "😢 Plant Died"}</h1>
          <div className="result-message">
            {success ? (
              <>
                <h2>Your plant grew successfully!</h2>
                <p>You learned how to care for plants properly. Great job!</p>
              </>
            ) : (
              <>
                <h2>Your plant didn't survive</h2>
                <p>Don't worry! Try again and remember the tips you learned.</p>
              </>
            )}
          </div>
          <div className="game-actions">
            <button className="play-again-btn" onClick={handleRestart}>Try Again</button>
            <button className="nav-btn" onClick={() => navigate("/games")}>Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="plant-paradise-container">
      <div className="game-header">
        <h1>🌱 Plant Paradise</h1>
        <p>Grow your plant by making the right choices!</p>
      </div>

      <div className="plant-display">
        <div className="plant-emoji">{getPlantEmoji()}</div>
        <div className="health-bar-container">
          <div className="health-label">
            <span>Plant Health</span>
            <span>{health}%</span>
          </div>
          <div className="health-bar">
            <div 
              className="health-fill" 
              style={{ 
                width: `${health}%`,
                backgroundColor: getHealthColor()
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className="choice-card">
        <h2>{choices[stage].title}</h2>
        
        {!showExplanation ? (
          <div className="options-grid">
            {choices[stage].options.map((option, index) => (
              <button
                key={index}
                className="choice-btn"
                onClick={() => handleChoice(option)}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="explanation-box">
            <p>{explanation}</p>
            <button className="next-btn" onClick={handleNext}>
              {stage === "fertilizer" ? "See Results" : "Next Choice"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PlantParadise;
