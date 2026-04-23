# 🌍 EcoQuest: Gamified Environmental Learning

![EcoQuest Platform Banner](https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1600)

**EcoQuest** is a comprehensive, production-grade Educational Technology (EdTech) platform designed to teach environmental science—aligned with real-world syllabi—through deep gamification. The objective is to replace traditional rote learning with interactive micro-games, dynamic quizzes, and a progression-based point system to dramatically increase student engagement and retention of ecological concepts.

### 🎯 Motivation & Core Problem Solved
Educational infrastructures are increasingly struggling to engage modern students using legacy tools. Furthermore, critical environmental lessons regarding Carbon Footprints, Conservation, and Recycling are often reduced to paragraphs in a textbook. **EcoQuest bridges this gap.** By gamifying the curriculum, we transform passive reading into active, reflex-driven learning, while simultaneously offering educators deep performance metrics to track student participation natively.

---

## 🛠️ Technology Stack
- **Frontend Panel:** React.js (Hooks & Context API) powered by Vite for lightning-fast HMR payload processing.
- **Styling:** Custom "Glassmorphism" Design System using vanilla CSS (responsive flexbox/grids, frosted glass overlays, CSS variables for theming).
- **Backend / Server:** Node.js runtime operating an Express.js cluster.
- **Database:** MongoDB utilizing Mongoose schemas to ensure ACID-like compliance in complex multi-tenant data relations.
- **Authentication:** Stateful JWT (JSON Web Token) with advanced custom Role-Based Access Control (RBAC) middlewares.

---

## 🌟 Key Features
* **4-Tier Multi-Tenant Isolation:** Complete data separation processing independent schools across the state reporting back to a single frictionless Superadmin interface.
* **Interactive Micro-Games:** Fully playable HTML5 state-driven games teaching ecology:
  * 🗑️ *Waste Sorting Game:* Teaches recycling via drag-and-drop mechanics.
  * 🌿 *Plant Paradise:* Teaches botany and biological care logic.
  * 💧 *Water Conservation:* Reflex-based pipe/leak management teaching resource conservation.
  * 🧠 *Eco Memory:* Cognitive matching game enforcing environmental vocabulary.
* **Dynamic Quiz Engine:** Teachers construct multiple-choice ecological quizzes via a clean UI. Students receive immediate feedback, automatically tracking points.
* **Global & Classroom Leaderboards:** Students level up and compete for ranks to encourage continuous engagement.
* **Seamless Authentication Wizards:** Multi-step wizard strictly routing users into pending approval queues based on role and school selection.
* **"Platform God Mode" Dashboard:** A global data analytics aggregator allowing the Platform Owner to survey overall platform health across the entire state.

---

## 👥 Role-Based Architecture (RBAC)

1. **🔷 Platform Owner (Superadmin)** 
   - *The Global Custodian:* Adds new schools to the database, approves Principal registrations, views global statewide gamification analytics. Evaluates platform-wide scaling.
2. **🏫 Principal (Admin)**
   - *The Local Manager:* Independently approves local teachers, assigns students to classrooms, monitors overall school health.
3. **👨‍🏫 Teacher**
   - *The Educator:* Creates quizzes, monitors analytical performance tracking reports, and manages the specific students assigned to their roster.
4. **🎓 Student** 
   - *The Learner:* Logs into a gamified dashboard to play syllabus-driven games, take quizzes, earn Eco-Points, and level up their global standing.

---

## 🏗️ System Architecture & Database Design

EcoQuest utilizes a highly relational Document-based structure (NoSQL) to ensure fast read-times for gamification dashboards.

- **`User` Model:** Handles authentication, RBAC hierarchy (`superadmin`, `admin`, `teacher`, `student`), point accumulation, level scaling formulas, and an embedded array of `badges` earned.
- **`School` Model:** Acts as a tenant container. It links `principals`, `teachers`, and `students` to a singular geo-isolated entity.
- **`Quiz` Model:** Contains embedded schemas for structured questions and correct-answer boolean mapping.
- **`GameSession` Session Module:** Tracks completion rates, highest scores, and timestamp metrics for the Analytics engine.

---

## 📡 API Routing Structure (Preview)
Our backend utilizes a strictly versioned RESTful architecture protected by Bearer Token Middleware.

```http
POST /api/auth/register      # Multi-tenant conditional registration wizard
POST /api/auth/login         # JWT issuance and role verification
GET  /api/admin/global       # Superadmin polling of statewide gamification health
GET  /api/schools/:id/users  # Principal scoped view of local teachers & students
POST /api/quizzes/create     # Teacher scoped generation of structural quizzes
PUT  /api/users/:id/points   # Student progression engine updating level/badges
```

---

## 🚀 Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local installation or Atlas Cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ecoquest.git
cd ecoquest
```

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

### 3. Backend Setup
Open a second terminal window.

```bash
cd backend

# Install dependencies
npm install

# Create a .env file and add your MongoDB URI and JWT Secret
echo "MONGODB_URI=mongodb://127.0.0.1:27017/ecoquest" > .env
echo "JWT_SECRET=your_super_secret_key" >> .env
echo "PORT=5000" >> .env

# Start the backend server
npm start
```

### 4. Database Seeding
To immediately grant yourself Superadmin access without having to wait in the approval queue:
```bash
cd backend
node createAdmin.js
```
*(Default Superadmin Login: `superadmin@ecoquest.com` / `superadmin123`)*

---

## 🎨 UI / UX Aesthetic & Design Patterns
The platform achieves a high-end, cohesive look by abstaining from heavy third-party CSS frameworks and utilizing a purely bespoke CSS architecture.
- **Glassmorphism:** Translating modern UI trends by stacking translucent, frosted-glass overlay panels (`backdrop-filter: blur(12px)`) on top of vibrant nature photography.
- **Predictable Color Psychology:** Utilizing Mint Greens to represent progress/success, Deep Oceans for navigational structures, and Dark Slates for readability contrast.
- **Device Agnostic:** Responsive flex-grid fallbacks ensure seamless usability on iPads, classroom projectors, and low-end mobile devices.

---

## 📈 Future Roadmap
- [ ] **AI-Powered Eco Hints:** Integrating generative AI to offer dynamic environmental feedback to students struggling with quizzes.
- [ ] **Parent Portal:** Creating a 5th tenant role for parents to monitor their child's gamification timeline.
- [ ] **Multiplayer Global Challenges:** Introducing real-time socket (Socket.io) competitions between different government schools.
- [ ] **Extended PWA Support:** Full Progressive Web App compilation for offline usability in rural regions.

---
**Disclaimer:** *This project was built to address the technological gap in modern environmental education in developing school ecosystems.*  
*Built with ❤️ for a Greener Tomorrow.*
