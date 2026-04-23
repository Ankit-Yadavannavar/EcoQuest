import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClimateChallenge.css';

const SCENARIOS = [
  {
    year: 1,
    title: 'Industrial Expansion',
    description: 'A major corporation wants to build a new factory in your state. It will create 5,000 jobs but increase emissions by 15%. Local farmers are protesting about water pollution.',
    choices: [
      {
        text: '✅ Approve with strict environmental regulations',
        environment: -5,
        economy: +15,
        happiness: +5,
        feedback: 'Smart compromise! The regulations reduce pollution by 60%, and jobs boost the economy. But monitoring costs are high.'
      },
      {
        text: '❌ Reject the factory entirely',
        environment: +10,
        economy: -10,
        happiness: -5,
        feedback: 'The environment is saved, but 5,000 families lose potential income. Some migrate to other states for work.'
      },
      {
        text: '🌱 Offer tax incentives for a green factory instead',
        environment: +5,
        economy: +8,
        happiness: +10,
        feedback: 'Brilliant! The company builds a solar-powered green factory. It costs more initially but becomes a model for others.'
      }
    ]
  },
  {
    year: 2,
    title: 'Water Crisis',
    description: 'A severe drought has hit Karnataka. Reservoirs are at 30% capacity. Cities demand water, but farmers need it for crops. You must decide water allocation.',
    choices: [
      {
        text: '🏙️ Prioritize cities — they have 10x more people',
        environment: -8,
        economy: +5,
        happiness: -5,
        feedback: 'City taps keep flowing, but farms fail. Food prices spike 40%. Rural protests escalate.'
      },
      {
        text: '🌾 Prioritize agriculture — food security is critical',
        environment: +5,
        economy: -5,
        happiness: -3,
        feedback: 'Farmers are grateful, but city residents face severe rationing. Industries reduce operations.'
      },
      {
        text: '💧 Invest in rainwater harvesting & water recycling for both',
        environment: +12,
        economy: -3,
        happiness: +12,
        feedback: 'It costs money upfront, but within months, recycled water covers 30% of city needs. A long-term winner!'
      }
    ]
  },
  {
    year: 3,
    title: 'Renewable Energy Push',
    description: 'Karnataka can invest in a massive solar farm (₹2000 crores) or continue with cheaper coal power. Solar will take 3 years to break even.',
    choices: [
      {
        text: '☀️ Go all-in on solar energy',
        environment: +20,
        economy: -10,
        happiness: +8,
        feedback: 'A bold move! Short-term budget pain, but emissions drop 25%. Karnataka becomes a clean energy leader.'
      },
      {
        text: '🏭 Stick with coal — it\'s cheaper now',
        environment: -15,
        economy: +10,
        happiness: -5,
        feedback: 'Cheaper electricity, but air quality worsens. Health costs rise by ₹500 crores annually. The world notices.'
      },
      {
        text: '⚡ Hybrid approach — 60% solar, 40% existing',
        environment: +12,
        economy: 0,
        happiness: +10,
        feedback: 'Balanced transition! Gradual shift minimizes disruption. Solar capacity grows steadily each year.'
      }
    ]
  },
  {
    year: 4,
    title: 'Forest Conservation vs. Housing',
    description: 'A rapidly growing city needs 10,000 new homes. The cheapest option is to clear 500 acres of forest. Environmental groups are outraged.',
    choices: [
      {
        text: '🏗️ Clear the forest — housing is urgent',
        environment: -20,
        economy: +8,
        happiness: -10,
        feedback: 'Houses are built, but flooding increases 300% without forest cover. Soil erosion worsens. Wildlife species decline.'
      },
      {
        text: '🏢 Build vertical — high-rises on existing land',
        environment: +5,
        economy: -5,
        happiness: +5,
        feedback: 'More expensive, but the forest stays intact. Apartments are smaller but modern. Public transit is needed.'
      },
      {
        text: '🌳 Build eco-friendly homes around the forest edge',
        environment: +10,
        economy: +3,
        happiness: +15,
        feedback: 'People love living near nature! Property values rise. The forest becomes a protected green belt. Win-win!'
      }
    ]
  },
  {
    year: 5,
    title: 'Waste Management Revolution',
    description: 'Your state generates 10,000 tons of waste daily. Landfills are overflowing. You need a waste strategy — fast.',
    choices: [
      {
        text: '🗑️ Build a new mega-landfill outside the city',
        environment: -12,
        economy: +5,
        happiness: -8,
        feedback: 'Out of sight, out of mind... until methane emissions spike and nearby villages report health problems.'
      },
      {
        text: '♻️ Implement mandatory segregation + recycling program',
        environment: +15,
        economy: -3,
        happiness: +5,
        feedback: 'Messy at first, but within a year, 40% of waste is recycled. New recycling businesses create jobs!'
      },
      {
        text: '🔥 Build waste-to-energy plants',
        environment: +8,
        economy: +8,
        happiness: +8,
        feedback: 'Waste generates electricity! Not perfect — some emissions — but far better than landfills. Electricity bills drop 5%.'
      }
    ]
  },
  {
    year: 6,
    title: 'Electric Vehicle Mandate',
    description: 'You can mandate that all new government vehicles must be electric. Private sector is watching. Infrastructure needs investment.',
    choices: [
      {
        text: '🔌 Full EV mandate for all government vehicles',
        environment: +18,
        economy: -8,
        happiness: +5,
        feedback: 'Huge upfront cost, but emissions from transport drop 20%. Charging infrastructure creates new businesses.'
      },
      {
        text: '🚗 No mandate — let the market decide',
        environment: -5,
        economy: +5,
        happiness: 0,
        feedback: 'Business as usual. Air quality in cities worsens. India misses EV adoption targets.'
      },
      {
        text: '🚌 Focus on electric public transport first',
        environment: +12,
        economy: -3,
        happiness: +12,
        feedback: 'Electric buses serve millions daily! Air quality in bus corridors improves 40%. People love the quiet buses.'
      }
    ]
  },
];

function ClimateChallenge() {
  const navigate = useNavigate();
  const [currentScenario, setCurrentScenario] = useState(0);
  const [scores, setScores] = useState({ environment: 50, economy: 50, happiness: 50 });
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [history, setHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const scenario = SCENARIOS[currentScenario];

  const makeChoice = (choiceIdx) => {
    if (showFeedback) return;
    const choice = scenario.choices[choiceIdx];
    setSelectedChoice(choiceIdx);
    setShowFeedback(true);

    const newScores = {
      environment: Math.max(0, Math.min(100, scores.environment + choice.environment)),
      economy: Math.max(0, Math.min(100, scores.economy + choice.economy)),
      happiness: Math.max(0, Math.min(100, scores.happiness + choice.happiness)),
    };
    setScores(newScores);
    setHistory(prev => [...prev, { scenario: scenario.title, choice: choice.text, scores: { ...newScores } }]);

    // Check if any score hits 0
    if (newScores.environment <= 0 || newScores.economy <= 0 || newScores.happiness <= 0) {
      setTimeout(() => setGameOver(true), 2000);
    }
  };

  const nextScenario = () => {
    if (currentScenario + 1 >= SCENARIOS.length) {
      setGameOver(true);
    } else {
      setCurrentScenario(prev => prev + 1);
      setSelectedChoice(null);
      setShowFeedback(false);
    }
  };

  const getOverallGrade = () => {
    const avg = (scores.environment + scores.economy + scores.happiness) / 3;
    if (avg >= 70) return { grade: 'A', title: 'Eco Visionary', emoji: '🏆', desc: 'You balanced growth and sustainability masterfully!' };
    if (avg >= 50) return { grade: 'B', title: 'Green Strategist', emoji: '🌿', desc: 'Good balance, but some areas need improvement.' };
    if (avg >= 30) return { grade: 'C', title: 'Learning Leader', emoji: '📚', desc: 'Tough choices were made. Learn from the outcomes!' };
    return { grade: 'D', title: 'Crisis Manager', emoji: '⚠️', desc: 'Your state faces serious challenges. Try different strategies!' };
  };

  const getBarColor = (value) => {
    if (value >= 70) return '#10b981';
    if (value >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const restart = () => {
    setCurrentScenario(0);
    setScores({ environment: 50, economy: 50, happiness: 50 });
    setSelectedChoice(null);
    setShowFeedback(false);
    setHistory([]);
    setGameOver(false);
  };

  if (gameOver) {
    const result = getOverallGrade();
    return (
      <div className="climate-container">
        <div className="cc-complete">
          <div className="cc-complete-icon">{result.emoji}</div>
          <h1>{result.title}</h1>
          <div className="cc-grade">Grade: {result.grade}</div>
          <p className="cc-grade-desc">{result.desc}</p>

          <div className="cc-final-meters">
            <div className="cc-meter">
              <span className="cc-meter-label">🌍 Environment</span>
              <div className="cc-meter-bar"><div className="cc-meter-fill" style={{ width: `${scores.environment}%`, background: getBarColor(scores.environment) }} /></div>
              <span className="cc-meter-value">{scores.environment}%</span>
            </div>
            <div className="cc-meter">
              <span className="cc-meter-label">💰 Economy</span>
              <div className="cc-meter-bar"><div className="cc-meter-fill" style={{ width: `${scores.economy}%`, background: getBarColor(scores.economy) }} /></div>
              <span className="cc-meter-value">{scores.economy}%</span>
            </div>
            <div className="cc-meter">
              <span className="cc-meter-label">😊 Happiness</span>
              <div className="cc-meter-bar"><div className="cc-meter-fill" style={{ width: `${scores.happiness}%`, background: getBarColor(scores.happiness) }} /></div>
              <span className="cc-meter-value">{scores.happiness}%</span>
            </div>
          </div>

          <h3 className="cc-history-title">Your Decisions:</h3>
          <div className="cc-history">
            {history.map((h, i) => (
              <div key={i} className="cc-history-item">
                <span className="cc-history-year">Year {i + 1}</span>
                <span className="cc-history-scenario">{h.scenario}</span>
                <span className="cc-history-choice">{h.choice}</span>
              </div>
            ))}
          </div>

          <div className="cc-complete-actions">
            <button className="cc-btn-primary" onClick={restart}>🔄 Try Again</button>
            <button className="cc-btn-secondary" onClick={() => navigate('/games')}>← Back to Games</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="climate-container">
      <div className="cc-header">
        <button className="cc-back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🌍 Climate Challenge</h1>
        <span className="cc-year-badge">Year {scenario.year} of {SCENARIOS.length}</span>
      </div>

      {/* Score Meters */}
      <div className="cc-meters">
        <div className="cc-meter">
          <span className="cc-meter-label">🌍 Environment</span>
          <div className="cc-meter-bar"><div className="cc-meter-fill" style={{ width: `${scores.environment}%`, background: getBarColor(scores.environment) }} /></div>
          <span className="cc-meter-value">{scores.environment}%</span>
        </div>
        <div className="cc-meter">
          <span className="cc-meter-label">💰 Economy</span>
          <div className="cc-meter-bar"><div className="cc-meter-fill" style={{ width: `${scores.economy}%`, background: getBarColor(scores.economy) }} /></div>
          <span className="cc-meter-value">{scores.economy}%</span>
        </div>
        <div className="cc-meter">
          <span className="cc-meter-label">😊 Happiness</span>
          <div className="cc-meter-bar"><div className="cc-meter-fill" style={{ width: `${scores.happiness}%`, background: getBarColor(scores.happiness) }} /></div>
          <span className="cc-meter-value">{scores.happiness}%</span>
        </div>
      </div>

      {/* Scenario Card */}
      <div className="cc-scenario">
        <div className="cc-scenario-header">
          <span className="cc-scenario-year">Year {scenario.year}</span>
          <h2>{scenario.title}</h2>
        </div>
        <p className="cc-scenario-desc">{scenario.description}</p>

        <div className="cc-choices">
          {scenario.choices.map((choice, idx) => (
            <button
              key={idx}
              className={`cc-choice ${selectedChoice === idx ? 'selected' : ''} ${showFeedback && selectedChoice !== idx ? 'dimmed' : ''}`}
              onClick={() => makeChoice(idx)}
              disabled={showFeedback}
            >
              {choice.text}
              {showFeedback && selectedChoice === idx && (
                <div className="cc-impact">
                  <span style={{ color: choice.environment >= 0 ? '#34d399' : '#f87171' }}>🌍 {choice.environment > 0 ? '+' : ''}{choice.environment}</span>
                  <span style={{ color: choice.economy >= 0 ? '#34d399' : '#f87171' }}>💰 {choice.economy > 0 ? '+' : ''}{choice.economy}</span>
                  <span style={{ color: choice.happiness >= 0 ? '#34d399' : '#f87171' }}>😊 {choice.happiness > 0 ? '+' : ''}{choice.happiness}</span>
                </div>
              )}
            </button>
          ))}
        </div>

        {showFeedback && (
          <div className="cc-feedback">
            <p>{scenario.choices[selectedChoice].feedback}</p>
            <button className="cc-btn-primary" onClick={nextScenario}>
              {currentScenario + 1 >= SCENARIOS.length ? '🏆 See Final Results' : `Continue to Year ${scenario.year + 1} →`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClimateChallenge;
