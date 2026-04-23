# Karnataka Syllabus-Based Environmental Education Games

## 📚 Karnataka Syllabus References

### Official Sources:
1. **KSEEB (Karnataka Secondary Education Examination Board)**
   - Website: https://kseeb.kar.nic.in/
   - Textbooks: https://ktbs.kar.nic.in/new/index.html
   - Grades 5-10 Environmental Science syllabus

2. **Karnataka PU Board (Pre-University)**
   - Website: https://pue.kar.nic.in/
   - Grades 11-12 Environmental Science syllabus

3. **KTBS (Karnataka Textbook Society)**
   - Digital textbooks: https://ktbs.kar.nic.in/
   - Environmental Studies chapters for each grade

---

## 🎓 Grade-Wise Syllabus Topics & Game Design

### **Grades 5-7: Elementary Level**

#### **Syllabus Topics (KSEEB):**
- **Grade 5:** Water conservation, Waste management, Plants and animals
- **Grade 6:** Air pollution, Soil conservation, Forest resources
- **Grade 7:** Natural resources, Biodiversity, Climate basics

**Reference:** KTBS Grade 5-7 Environmental Studies textbooks
**Link:** https://ktbs.kar.nic.in/new/website%20textbooks/class5/5th-english-evs-1.pdf

---

### **Game 1: Water Detective (Grades 5-7)**

**Learning Objective:** Water conservation and identifying water wastage
**Syllabus Mapping:** Grade 5 - Chapter: "Water - A Precious Resource"

**Gameplay Summary:**
- Student explores a virtual house with 8 rooms
- Click on items to find water wastage (leaking tap, running shower, etc.)
- Timer-based: Find all 10 water wastage points in 3 minutes
- Each correct identification shows water saved in liters

**UI Components:**
```
- House map with clickable rooms
- Water meter showing liters wasted/saved
- Hint button (reduces score)
- Educational popup for each item
```

**Scoring & Feedback:**
```javascript
{
  action: "Found leaking tap",
  points: +10,
  feedback: {
    immediate: "Great! A leaking tap wastes 30 liters per day",
    fact: "In Karnataka, 40% of water is lost due to leaks",
    solution: "Fix leaks immediately. One drop per second = 15 liters/day",
    realWorld: "Bangalore loses 50% of water supply to leaks and theft"
  }
}
```

---

### **Game 2: Waste Sorting Challenge (Grades 5-7)**

**Learning Objective:** Waste segregation and recycling
**Syllabus Mapping:** Grade 6 - Chapter: "Garbage In, Garbage Out"

**Gameplay Summary:**
- Drag-and-drop items into 4 bins: Wet, Dry, E-waste, Hazardous
- 20 items appear one by one
- Progressive difficulty (more items, less time)
- Shows decomposition time for each item

**UI Components:**
```
- 4 colored bins with labels
- Conveyor belt with waste items
- Timer and score display
- Decomposition timeline chart
```

**Scoring & Feedback:**
```javascript
{
  item: "Plastic bottle",
  correctBin: "Dry waste",
  points: +5,
  feedback: {
    why: "Plastic is recyclable dry waste",
    decomposition: "Takes 450 years to decompose in landfill",
    recycling: "Recycling 1 plastic bottle saves energy to power laptop for 3 hours",
    karnataka: "Bangalore generates 5000 tons of waste daily, only 30% segregated"
  }
}
```

---

### **Grades 8-9: Middle School Level**

#### **Syllabus Topics (KSEEB):**
- **Grade 8:** Pollution types, Ecosystem balance, Energy conservation
- **Grade 9:** Carbon footprint, Sustainable development, Environmental laws

**Reference:** KSEEB Grade 8-9 Science textbooks
**Link:** https://ktbs.kar.nic.in/new/website%20textbooks/class8/8th-english-science.pdf

---

### **Game 3: Pollution Detective (Grades 8-9)**

**Learning Objective:** Identify pollution sources and their impact
**Syllabus Mapping:** Grade 8 - Chapter: "Pollution of Air and Water"

**Gameplay Summary:**
- Investigate a Karnataka city (Bangalore/Mysore/Hubli)
- Use "pollution meter" to scan different areas
- Identify 5 pollution sources (factories, vehicles, construction, etc.)
- Collect evidence and suggest solutions
- Real data from Karnataka Pollution Control Board

**UI Components:**
```
- City map with hotspots
- Pollution meter (AQI display)
- Evidence collection panel
- Solution suggestion interface
- Real-time AQI comparison
```

**Scoring & Feedback:**
```javascript
{
  location: "Industrial area near Peenya",
  pollutionType: "Air pollution - PM2.5",
  reading: "AQI 250 (Very Poor)",
  points: +15,
  feedback: {
    health: "PM2.5 causes respiratory diseases. Bangalore's AQI often exceeds 150",
    source: "Industrial emissions + vehicle exhaust",
    solution: "Industries must install scrubbers. Promote public transport",
    law: "Air (Prevention and Control of Pollution) Act, 1981",
    karnataka: "KSPCB monitors 50+ stations. Check: kspcb.gov.in"
  }
}
```

---

### **Game 4: Ecosystem Balance Simulator (Grades 8-9)**

**Learning Objective:** Food chains, biodiversity, and ecosystem interdependence
**Syllabus Mapping:** Grade 9 - Chapter: "Natural Resources"

**Gameplay Summary:**
- Manage a Karnataka forest ecosystem (Western Ghats)
- Add/remove species and observe population changes
- Balance predator-prey relationships
- Introduce human activities and see impact
- Based on real Western Ghats biodiversity

**UI Components:**
```
- Ecosystem visualization
- Species population graphs
- Action buttons (add/remove species)
- Impact meter (biodiversity index)
- Time-lapse simulation
```

**Scoring & Feedback:**
```javascript
{
  action: "Removed all tigers from Western Ghats",
  consequence: "Deer population exploded → Overgrazing → Forest degradation",
  points: -20,
  feedback: {
    concept: "Trophic Cascade",
    explanation: "Top predators control herbivore populations. Without tigers, deer destroy vegetation",
    realExample: "Project Tiger in Nagarhole National Park maintains ecosystem balance",
    biodiversity: "Western Ghats: UNESCO World Heritage Site, 325 globally threatened species",
    solution: "Protect apex predators. Karnataka has 524 tigers (2018 census)"
  }
}
```

---

### **Grades 10-12: High School/PUC Level**

#### **Syllabus Topics (KSEEB/PU Board):**
- **Grade 10:** Environmental issues, Conservation strategies, Sustainable practices
- **Grade 11-12 (PUC):** Climate change, Environmental policies, Ecological footprint

**Reference:** Karnataka PU Environmental Science textbook
**Link:** https://pue.kar.nic.in/ (Syllabus section)

---

### **Game 5: Climate Policy Simulator (Grades 10-12)**

**Learning Objective:** Climate change mitigation and policy decisions
**Syllabus Mapping:** PUC - Chapter: "Global Environmental Issues"

**Gameplay Summary:**
- Play as Karnataka Chief Minister
- Implement environmental policies over 10 years
- Balance economy, environment, and public opinion
- Real data from Karnataka State Action Plan on Climate Change (KSAPCC)
- See impact on temperature, emissions, GDP

**UI Components:**
```
- Policy selection dashboard
- Multi-metric graphs (emissions, GDP, temperature)
- Public opinion meter
- Budget allocation interface
- Climate projection timeline
```

**Scoring & Feedback:**
```javascript
{
  policy: "Ban single-use plastic in Karnataka",
  effects: {
    emissions: -5%,
    economy: -1% (short-term),
    publicSupport: +15%,
    waste: -30%
  },
  points: +25,
  feedback: {
    immediate: "Karnataka banned plastic bags in 2016",
    impact: "Reduces 1000 tons of plastic waste daily in Bangalore alone",
    challenge: "Enforcement is difficult. Need alternatives like cloth bags",
    economics: "Creates jobs in cloth bag manufacturing",
    realData: "Karnataka generates 3000 tons plastic waste/day",
    reference: "Karnataka State Pollution Control Board report 2020"
  }
}
```

---

### **Game 6: Sustainable City Builder (Grades 10-12)**

**Learning Objective:** Urban planning, sustainability, and resource management
**Syllabus Mapping:** PUC - Chapter: "Sustainable Development"

**Gameplay Summary:**
- Design a sustainable Karnataka city from scratch
- Manage water, energy, waste, transport, green spaces
- Handle population growth and climate events
- Based on Bangalore's Smart City mission
- 50-year simulation with real challenges

**UI Components:**
```
- City planning grid
- Resource meters (water, energy, waste capacity)
- Infrastructure menu (solar, metro, parks, etc.)
- Event notifications (drought, flood, heatwave)
- Sustainability scorecard
```

**Scoring & Feedback:**
```javascript
{
  decision: "Build metro rail network",
  cost: "₹50,000 crore",
  effects: {
    traffic: -40%,
    airPollution: -25%,
    publicTransport: +60%,
    carbonEmissions: -30%
  },
  points: +30,
  feedback: {
    immediate: "Bangalore Metro (Namma Metro) reduces 1.5 lakh vehicles daily",
    longTerm: "Metro reduces 2 lakh tons CO2 annually",
    economics: "₹1 invested in metro saves ₹3 in road infrastructure",
    health: "Reduces respiratory diseases by improving air quality",
    karnataka: "Phase 1: 42 km operational. Phase 2: 72 km under construction",
    reference: "Bangalore Metro Rail Corporation Ltd (BMRCL) data"
  }
}
```

---

## 🎮 React Component Architecture

### **Dynamic Game Loader Component**

```javascript
// GameLoader.jsx
import { useState, useEffect } from 'react';

// Import all game components
import WaterDetective from './games/elementary/WaterDetective';
import WasteSorting from './games/elementary/WasteSorting';
import PollutionDetective from './games/middle/PollutionDetective';
import EcosystemSimulator from './games/middle/EcosystemSimulator';
import ClimatePolicySimulator from './games/high/ClimatePolicySimulator';
import SustainableCityBuilder from './games/high/SustainableCityBuilder';

// Game mapping by grade
const GAME_MAP = {
  5: { WaterDetective, WasteSorting },
  6: { WaterDetective, WasteSorting },
  7: { WaterDetective, WasteSorting },
  8: { PollutionDetective, EcosystemSimulator },
  9: { PollutionDetective, EcosystemSimulator },
  10: { ClimatePolicySimulator, SustainableCityBuilder },
  11: { ClimatePolicySimulator, SustainableCityBuilder },
  12: { ClimatePolicySimulator, SustainableCityBuilder }
};

function GameLoader({ grade, gameSlug }) {
  const [gameConfig, setGameConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGameConfig();
  }, [grade, gameSlug]);

  const fetchGameConfig = async () => {
    try {
      // Fetch grade-specific game configuration
      const response = await fetch(
        `http://localhost:5000/api/games/config?grade=${grade}&slug=${gameSlug}`
      );
      const data = await response.json();
      setGameConfig(data.data);
    } catch (error) {
      console.error('Error loading game:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading game...</div>;

  // Get available games for this grade
  const availableGames = GAME_MAP[grade];
  
  // Dynamically select the game component
  const GameComponent = availableGames[gameSlug];

  if (!GameComponent) {
    return <div>Game not available for your grade</div>;
  }

  return (
    <GameComponent 
      grade={grade}
      config={gameConfig}
      onComplete={handleGameComplete}
    />
  );
}

// Usage in App.jsx
<Route path="/games/:gameSlug" element={
  <ProtectedRoute>
    <GameLoader grade={userData.grade} gameSlug={params.gameSlug} />
  </ProtectedRoute>
} />
```

---

### **Example: Elementary Game Component**

```javascript
// WaterDetective.jsx (Grades 5-7)
function WaterDetective({ grade, config, onComplete }) {
  const [score, setScore] = useState(0);
  const [foundItems, setFoundItems] = useState([]);

  const handleItemClick = (item) => {
    // Check if correct
    if (item.isWastage) {
      setScore(score + 10);
      setFoundItems([...foundItems, item]);
      
      // Show educational feedback
      showFeedback({
        title: item.name,
        waterSaved: item.litersSaved,
        fact: item.educationalFact,
        solution: item.solution
      });
    }
  };

  return (
    <div className="water-detective-game">
      <h2>Water Detective - Grade {grade}</h2>
      <div className="score">Score: {score}</div>
      <div className="house-map">
        {config.rooms.map(room => (
          <Room key={room.id} room={room} onItemClick={handleItemClick} />
        ))}
      </div>
    </div>
  );
}
```

---

### **Example: Middle School Game Component**

```javascript
// PollutionDetective.jsx (Grades 8-9)
function PollutionDetective({ grade, config, onComplete }) {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [evidence, setEvidence] = useState([]);
  const [aqiReading, setAqiReading] = useState(0);

  const scanLocation = async (location) => {
    // Fetch real AQI data or use game data
    const response = await fetch(
      `http://localhost:5000/api/games/pollution/scan?location=${location.id}`
    );
    const data = await response.json();
    
    setAqiReading(data.aqi);
    showPollutionAnalysis(data);
  };

  return (
    <div className="pollution-detective-game">
      <h2>Pollution Detective - Grade {grade}</h2>
      <div className="aqi-meter">AQI: {aqiReading}</div>
      <CityMap locations={config.locations} onScan={scanLocation} />
      <EvidencePanel evidence={evidence} />
    </div>
  );
}
```

---

### **Example: High School Game Component**

```javascript
// ClimatePolicySimulator.jsx (Grades 10-12)
function ClimatePolicySimulator({ grade, config, onComplete }) {
  const [year, setYear] = useState(2024);
  const [metrics, setMetrics] = useState({
    emissions: 100,
    gdp: 100,
    publicSupport: 50
  });
  const [policies, setPolicies] = useState([]);

  const implementPolicy = async (policy) => {
    // Calculate policy impact
    const response = await fetch(
      'http://localhost:5000/api/games/climate/policy',
      {
        method: 'POST',
        body: JSON.stringify({ policy, currentMetrics: metrics })
      }
    );
    const result = await response.json();
    
    // Update metrics
    setMetrics(result.newMetrics);
    setPolicies([...policies, policy]);
    
    // Show detailed feedback
    showPolicyFeedback(result.feedback);
  };

  return (
    <div className="climate-policy-game">
      <h2>Climate Policy Simulator - Grade {grade}</h2>
      <div className="year">Year: {year}</div>
      <MetricsDashboard metrics={metrics} />
      <PolicyMenu policies={config.availablePolicies} onSelect={implementPolicy} />
      <ImpactGraph data={metrics} />
    </div>
  );
}
```

---

## 🔌 Backend API Endpoints

### **1. Get Grade-Specific Game Configuration**

```javascript
// GET /api/games/config?grade=8&slug=pollution-detective

Response: {
  success: true,
  data: {
    gameId: "pollution-detective",
    grade: 8,
    title: "Pollution Detective",
    syllabusChapter: "Pollution of Air and Water",
    learningObjectives: [
      "Identify pollution sources",
      "Understand AQI readings",
      "Suggest mitigation strategies"
    ],
    locations: [
      {
        id: "peenya-industrial",
        name: "Peenya Industrial Area",
        baseAQI: 180,
        pollutionSources: ["factories", "vehicles"]
      }
    ],
    maxScore: 100,
    timeLimit: 600
  }
}
```

---

### **2. Save Game Results**

```javascript
// POST /api/games/results

Request: {
  userId: "user123",
  gameId: "water-detective",
  grade: 5,
  score: 85,
  timeSpent: 420,
  itemsFound: 8,
  conceptsMastered: ["water-conservation", "leak-detection"],
  mistakes: [
    {
      item: "Running tap",
      studentAnswer: "Not wastage",
      correctAnswer: "Wastage",
      explanation: "Running tap wastes 6 liters per minute"
    }
  ]
}

Response: {
  success: true,
  pointsEarned: 85,
  badgesUnlocked: ["Water Saver"],
  nextRecommendation: "waste-sorting",
  feedback: {
    strengths: ["Quick identification", "Good understanding of leaks"],
    improvements: ["Review running water wastage"],
    resources: [
      {
        title: "Water Conservation Tips",
        url: "https://ktbs.kar.nic.in/water-conservation"
      }
    ]
  }
}
```

---

### **3. Get Available Games for Grade**

```javascript
// GET /api/games/available?grade=8

Response: {
  success: true,
  data: [
    {
      id: "pollution-detective",
      title: "Pollution Detective",
      grade: 8,
      syllabusChapter: "Pollution of Air and Water",
      difficulty: "medium",
      estimatedTime: "15 minutes",
      thumbnail: "/images/pollution-detective.png",
      isCompleted: false,
      bestScore: null
    },
    {
      id: "ecosystem-simulator",
      title: "Ecosystem Balance Simulator",
      grade: 8,
      syllabusChapter: "Natural Resources",
      difficulty: "medium",
      estimatedTime: "20 minutes",
      thumbnail: "/images/ecosystem.png",
      isCompleted: true,
      bestScore: 92
    }
  ]
}
```

---

### **4. Get Syllabus-Mapped Content**

```javascript
// GET /api/syllabus/topics?grade=8

Response: {
  success: true,
  data: {
    grade: 8,
    board: "KSEEB",
    subject: "Environmental Science",
    chapters: [
      {
        chapterNumber: 1,
        title: "Pollution of Air and Water",
        topics: [
          "Air pollution sources",
          "Water pollution causes",
          "AQI measurement",
          "Pollution control methods"
        ],
        games: ["pollution-detective"],
        resources: [
          {
            type: "textbook",
            url: "https://ktbs.kar.nic.in/new/website%20textbooks/class8/8th-english-science.pdf",
            pages: "45-62"
          }
        ]
      }
    ]
  }
}
```

---

## 📊 Database Schema

### **Game Model**

```javascript
{
  gameId: String,
  title: String,
  slug: String,
  gradeRange: [Number], // [5, 6, 7]
  syllabusChapter: String,
  board: "KSEEB" | "PU",
  learningObjectives: [String],
  difficulty: "easy" | "medium" | "hard",
  maxScore: Number,
  timeLimit: Number,
  config: Object, // Game-specific configuration
  isActive: Boolean
}
```

### **GameResult Model**

```javascript
{
  userId: ObjectId,
  gameId: String,
  grade: Number,
  score: Number,
  maxScore: Number,
  timeSpent: Number,
  completed: Boolean,
  conceptsMastered: [String],
  mistakes: [Object],
  playedAt: Date
}
```

---

## 🎯 Implementation Priority

### Phase 1: Elementary Games (Grades 5-7)
1. Water Detective
2. Waste Sorting Challenge

### Phase 2: Middle School Games (Grades 8-9)
3. Pollution Detective
4. Ecosystem Simulator

### Phase 3: High School Games (Grades 10-12)
5. Climate Policy Simulator
6. Sustainable City Builder

---

## 📚 Karnataka-Specific Resources

1. **KTBS Digital Textbooks:** https://ktbs.kar.nic.in/new/index.html
2. **KSPCB (Pollution Data):** https://kspcb.gov.in/
3. **Karnataka State Action Plan on Climate Change:** Available on Karnataka govt website
4. **Bangalore Metro Data:** https://english.bmrc.co.in/
5. **Western Ghats Biodiversity:** https://wgbis.ces.iisc.ac.in/

---

This design ensures every game is directly mapped to Karnataka syllabus topics, uses real local data, and provides meaningful educational feedback aligned with what students learn in their textbooks.
