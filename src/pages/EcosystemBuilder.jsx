import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGradeTier } from '../config';
import './EcosystemBuilder.css';

const ECOSYSTEMS = {
  middle: {
    name: 'Forest Ecosystem',
    intro: 'Build a balanced forest ecosystem! Choose wisely — every species affects the balance.',
    rounds: [
      {
        title: 'Choose Your Producers',
        description: 'Producers form the base of the food chain. They convert sunlight into energy.',
        options: [
          { name: 'Oak Trees', icon: '🌳', balance: 3, fact: 'Oak trees provide food and shelter for 500+ species!' },
          { name: 'Only Grass', icon: '🌾', balance: 1, fact: 'Grass alone can\'t support a diverse forest ecosystem.' },
          { name: 'Mixed Plants', icon: '🌿', balance: 5, fact: 'Biodiversity in plants supports the most wildlife!' },
        ]
      },
      {
        title: 'Choose Primary Consumers',
        description: 'Herbivores eat plants and are food for predators.',
        options: [
          { name: 'Just Rabbits', icon: '🐰', balance: 2, fact: 'Without predators, rabbit populations explode and destroy vegetation.' },
          { name: 'Deer & Squirrels', icon: '🦌', balance: 4, fact: 'Multiple herbivore species spread grazing pressure across plants.' },
          { name: 'Diverse Herbivores', icon: '🦋', balance: 5, fact: 'Insects, birds, and mammals each fill unique ecological niches!' },
        ]
      },
      {
        title: 'Choose Predators',
        description: 'Predators control herbivore populations and maintain balance.',
        options: [
          { name: 'No Predators', icon: '❌', balance: 0, fact: 'Without predators, herbivores destroy all vegetation — ecosystem collapse!' },
          { name: 'Just Wolves', icon: '🐺', balance: 3, fact: 'Wolves keep deer populations in check (called a trophic cascade).' },
          { name: 'Natural Mix', icon: '🦅', balance: 5, fact: 'Hawks, foxes, and wolves each control different prey — perfect balance!' },
        ]
      },
      {
        title: 'Choose Decomposers',
        description: 'Decomposers recycle dead matter back into nutrients for plants.',
        options: [
          { name: 'Skip Decomposers', icon: '⛔', balance: 0, fact: 'Without decomposers, nutrients stay locked in dead matter — plants starve!' },
          { name: 'Just Mushrooms', icon: '🍄', balance: 3, fact: 'Fungi break down tough wood and lignin that bacteria can\'t!' },
          { name: 'Full Cycle', icon: '🔄', balance: 5, fact: 'Fungi + bacteria + worms = complete nutrient recycling!' },
        ]
      }
    ]
  },
  hard: {
    name: 'Marine Ecosystem',
    intro: 'Build a balanced ocean ecosystem. Marine environments are incredibly complex!',
    rounds: [
      {
        title: 'Ocean Producers',
        description: 'Phytoplankton produce 50% of Earth\'s oxygen!',
        options: [
          { name: 'Seaweed Only', icon: '🌿', balance: 2, fact: 'Seaweed is important but can\'t support deep ocean life.' },
          { name: 'Phytoplankton', icon: '🦠', balance: 4, fact: 'These tiny organisms form the base of ocean food webs!' },
          { name: 'Coral + Plankton', icon: '🪸', balance: 5, fact: 'Coral reefs are the rainforests of the sea — maximum biodiversity!' },
        ]
      },
      {
        title: 'Small Marine Life',
        description: 'Small fish and invertebrates connect producers to large predators.',
        options: [
          { name: 'Just Clownfish', icon: '🐠', balance: 2, fact: 'One species can\'t fill all ecological roles in an ocean.' },
          { name: 'Mixed Small Fish', icon: '🐟', balance: 4, fact: 'Schools of different fish species create a resilient food chain!' },
          { name: 'Full Diversity', icon: '🦀', balance: 5, fact: 'Crabs, starfish, small fish, and shrimp each control different organisms!' },
        ]
      },
      {
        title: 'Apex Predators',
        description: 'Top predators keep the entire ecosystem in check.',
        options: [
          { name: 'Remove Sharks', icon: '🚫', balance: 0, fact: 'Without sharks, mid-level predators explode and wipe out small fish!' },
          { name: 'Sharks Only', icon: '🦈', balance: 3, fact: 'Sharks control sea lion and large fish populations effectively.' },
          { name: 'Diverse Apex', icon: '🐋', balance: 5, fact: 'Whales, sharks, and dolphins each regulate different parts of the food web!' },
        ]
      },
      {
        title: 'Human Impact',
        description: 'How should humans interact with this ecosystem?',
        options: [
          { name: 'Overfishing', icon: '🎣', balance: -2, fact: 'Overfishing has reduced large fish populations by 90% since 1950!' },
          { name: 'Sustainable Fishing', icon: '🐟', balance: 3, fact: 'Sustainable practices allow fish to reproduce and maintain populations.' },
          { name: 'Marine Protected Area', icon: '🛡️', balance: 5, fact: 'Protected areas allow damaged ecosystems to recover fully!' },
        ]
      }
    ]
  }
};

function EcosystemBuilder() {
  const navigate = useNavigate();
  const grade = parseInt(localStorage.getItem('grade')) || 7;
  const tier = getGradeTier(grade);

  const ecosystemKey = tier.key === 'high' || tier.key === 'puc' ? 'hard' : 'middle';
  const ecosystem = ECOSYSTEMS[ecosystemKey];

  const [currentRound, setCurrentRound] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);
  const [choices, setChoices] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);

  const handleChoice = (option) => {
    setTotalBalance(totalBalance + option.balance);
    setChoices([...choices, option]);
    setCurrentFeedback(option);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    if (currentRound < ecosystem.rounds.length - 1) {
      setCurrentRound(currentRound + 1);
    } else {
      setGameComplete(true);
    }
  };

  const getHealthLevel = () => {
    const maxBalance = ecosystem.rounds.length * 5;
    const percentage = (totalBalance / maxBalance) * 100;
    if (percentage >= 80) return { label: 'Thriving! 🌟', color: '#10b981', emoji: '🌳' };
    if (percentage >= 50) return { label: 'Stable', color: '#f59e0b', emoji: '🌿' };
    if (percentage >= 25) return { label: 'Struggling', color: '#ef4444', emoji: '🌾' };
    return { label: 'Collapsed!', color: '#dc2626', emoji: '🏜️' };
  };

  const handleRestart = () => {
    setCurrentRound(0);
    setTotalBalance(0);
    setChoices([]);
    setShowFeedback(false);
    setCurrentFeedback(null);
    setGameComplete(false);
  };

  if (gameComplete) {
    const health = getHealthLevel();
    return (
      <div className="ecosystem-complete">
        <div className="complete-card">
          <div className="ecosystem-emoji">{health.emoji}</div>
          <h1>Ecosystem Result</h1>
          <h2 style={{ color: health.color }}>{health.label}</h2>
          <div className="balance-meter">
            <div className="meter-fill" style={{
              width: `${Math.max(0, Math.min(100, (totalBalance / (ecosystem.rounds.length * 5)) * 100))}%`,
              background: health.color
            }}></div>
          </div>
          <p>Balance Score: {totalBalance}/{ecosystem.rounds.length * 5}</p>
          <div className="choices-review">
            <h3>Your Choices:</h3>
            {choices.map((c, i) => (
              <div key={i} className="choice-review-item">
                <span>{c.icon} {c.name}</span>
                <span className={c.balance >= 4 ? 'good' : c.balance >= 2 ? 'ok' : 'bad'}>
                  {c.balance >= 4 ? '✅' : c.balance >= 2 ? '⚠️' : '❌'}
                </span>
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

  const round = ecosystem.rounds[currentRound];

  return (
    <div className="ecosystem-container">
      <div className="eco-header">
        <button className="back-btn" onClick={() => navigate('/games')}>← Back</button>
        <h1>🌍 {ecosystem.name}</h1>
        <div className="round-info">Round {currentRound + 1}/{ecosystem.rounds.length}</div>
      </div>

      <div className="balance-indicator">
        <span>Ecosystem Balance</span>
        <div className="balance-bar">
          <div className="balance-fill" style={{
            width: `${Math.max(5, Math.min(100, (totalBalance / (ecosystem.rounds.length * 5)) * 100))}%`,
            background: getHealthLevel().color
          }}></div>
        </div>
      </div>

      <div className="round-card">
        <h2>{round.title}</h2>
        <p className="round-desc">{round.description}</p>

        {!showFeedback ? (
          <div className="eco-options">
            {round.options.map((opt, i) => (
              <button key={i} className="eco-option" onClick={() => handleChoice(opt)}>
                <span className="opt-icon">{opt.icon}</span>
                <span className="opt-name">{opt.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className={`eco-feedback ${currentFeedback.balance >= 4 ? 'good' : currentFeedback.balance >= 2 ? 'ok' : 'bad'}`}>
            <div className="feedback-header">
              <span className="feedback-icon">{currentFeedback.icon}</span>
              <span>{currentFeedback.name}</span>
              <span className="feedback-score">
                {currentFeedback.balance >= 4 ? '✅ Great!' : currentFeedback.balance >= 2 ? '⚠️ OK' : '❌ Poor'}
              </span>
            </div>
            <p className="feedback-fact">{currentFeedback.fact}</p>
            <button className="next-btn" onClick={handleNext}>
              {currentRound < ecosystem.rounds.length - 1 ? 'Next Round →' : 'See Results →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default EcosystemBuilder;
