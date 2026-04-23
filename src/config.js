// ─── API Configuration ───────────────────────────────────────────────
export const API_BASE_URL = 'http://localhost:5000';

// ─── Grade Tier Definitions ──────────────────────────────────────────
export const GRADE_TIERS = {
  elementary: { grades: [5, 6], label: 'Explorer', color: '#10b981', difficulty: 'Easy', institutionType: 'school' },
  middle:     { grades: [7, 8], label: 'Adventurer', color: '#3b82f6', difficulty: 'Medium', institutionType: 'school' },
  high:       { grades: [9, 10], label: 'Champion', color: '#8b5cf6', difficulty: 'Hard', institutionType: 'school' },
  puc:        { grades: [11, 12], label: 'Master', color: '#ef4444', difficulty: 'Advanced', institutionType: 'college' },
};

export function getGradeTier(grade) {
  const g = parseInt(grade);
  for (const [key, tier] of Object.entries(GRADE_TIERS)) {
    if (tier.grades.includes(g)) return { key, ...tier };
  }
  return { key: 'elementary', ...GRADE_TIERS.elementary };
}

// Helper: school or college based on grade
export function getInstitutionType(grade) {
  const g = parseInt(grade);
  return (g >= 11) ? 'college' : 'school';
}

// ─── Game Definitions Per Grade ──────────────────────────────────────
export const GAMES_BY_GRADE = {
  elementary: [
    { id: 'eco-memory', name: 'Eco Memory Match', icon: '🧩', desc: 'Match environmental pairs and learn fun eco-facts!', path: '/eco-memory', difficulty: 1 },
    { id: 'waste-game', name: 'Waste Sorting', icon: '♻️', desc: 'Sort waste into the right bins — drag & drop!', path: '/waste-game', difficulty: 1 },
    { id: 'water-game', name: 'Water Heroes', icon: '💧', desc: 'Save water by making smart choices!', path: '/water-game', difficulty: 1 },
    { id: 'eco-word-scramble', name: 'Eco Word Scramble', icon: '🔤', desc: 'Unscramble eco-words and learn amazing nature facts!', path: '/eco-word-scramble', difficulty: 1 },
  ],
  middle: [
    { id: 'eco-memory', name: 'Eco Memory Match', icon: '🧩', desc: 'Match environmental pairs and learn eco-facts!', path: '/eco-memory', difficulty: 2 },
    { id: 'waste-game', name: 'Waste Segregation Pro', icon: '♻️', desc: 'Sort complex waste types with time pressure!', path: '/waste-game', difficulty: 2 },
    { id: 'ecosystem-builder', name: 'Ecosystem Builder', icon: '🌍', desc: 'Build a balanced ecosystem — every choice matters!', path: '/ecosystem-builder', difficulty: 2 },
    { id: 'water-game', name: 'Water Conservation', icon: '🌊', desc: 'Advanced water scenarios with real-world data!', path: '/water-game', difficulty: 2 },
    { id: 'eco-quiz-wheel', name: 'Eco Quiz Wheel', icon: '🎡', desc: 'Spin the wheel and answer eco-trivia across categories!', path: '/eco-quiz-wheel', difficulty: 2 },
  ],
  high: [
    { id: 'carbon-calculator', name: 'Carbon Footprint', icon: '🏭', desc: 'Calculate your carbon footprint with real data!', path: '/carbon-calculator', difficulty: 3 },
    { id: 'ecosystem-builder', name: 'Ecosystem Challenge', icon: '🌍', desc: 'Build complex ecosystems with food webs & balance!', path: '/ecosystem-builder', difficulty: 3 },
    { id: 'waste-game', name: 'Waste Management Expert', icon: '♻️', desc: 'Industrial waste classification & management!', path: '/waste-game', difficulty: 3 },
    { id: 'plant-paradise', name: 'Botanical Science', icon: '🧬', desc: 'Advanced plant biology & growth optimization!', path: '/plant-paradise', difficulty: 3 },
    { id: 'eco-snake-game', name: 'Eco Snake Adventure', icon: '🐍', desc: 'Collect eco-items and dodge pollution in this classic game!', path: '/eco-snake-game', difficulty: 3 },
  ],
  puc: [
    { id: 'carbon-calculator', name: 'Sustainability Audit', icon: '📊', desc: 'Full environmental impact analysis with real metrics!', path: '/carbon-calculator', difficulty: 4 },
    { id: 'ecosystem-builder', name: 'Environmental Policy', icon: '⚖️', desc: 'Design environmental policies & see their impact!', path: '/ecosystem-builder', difficulty: 4 },
    { id: 'water-game', name: 'Water Crisis Simulator', icon: '🌊', desc: 'Manage water resources for an entire city!', path: '/water-game', difficulty: 4 },
    { id: 'climate-challenge', name: 'Climate Challenge', icon: '🌍', desc: 'Be the Environment Minister — make policy decisions that shape the future!', path: '/climate-challenge', difficulty: 4 },
  ],
};

export function getGamesForGrade(grade) {
  const tier = getGradeTier(grade);
  return GAMES_BY_GRADE[tier.key] || GAMES_BY_GRADE.elementary;
}
