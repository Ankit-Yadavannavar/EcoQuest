import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import StudentHome from "./pages/StudentHome";
import StudentDashboard from "./pages/StudentDashboard";
import Games from "./pages/Games";
import WasteGame from "./pages/WasteGame";
import WaterGame from "./pages/WaterGame";
import PlantParadise from "./pages/PlantParadise";
import EcoMemory from "./pages/EcoMemory";
import EcosystemBuilder from "./pages/EcosystemBuilder";
import CarbonCalculator from "./pages/CarbonCalculator";
import EcoWordScramble from "./pages/EcoWordScramble";
import EcoQuizWheel from "./pages/EcoQuizWheel";
import EcoSnakeGame from "./pages/EcoSnakeGame";
import ClimateChallenge from "./pages/ClimateChallenge";
import Quizzes from "./pages/Quizzes";
import QuizAttempt from "./pages/QuizAttempt";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import TeacherDashboard from "./pages/TeacherDashboard";
import CreateQuiz from "./pages/CreateQuiz";
import Students from "./pages/Students";
import Reports from "./pages/Reports";
import AdminDashboard from "./pages/AdminDashboard";
import PendingTeachers from "./pages/admin/PendingTeachers";
import UserManagement from "./pages/admin/UserManagement";
import SuperAdminMonitoring from "./pages/admin/SuperAdminMonitoring";
import StudentAssignment from "./pages/admin/StudentAssignment";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import PendingApproval from "./pages/PendingApproval";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/pending-approval" element={<PendingApproval />} />

        {/* Protected Student Routes */}
        <Route path="/student-home" element={<ProtectedRoute><StudentHome /></ProtectedRoute>} />
        <Route path="/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
        <Route path="/games" element={<ProtectedRoute><Games /></ProtectedRoute>} />
        <Route path="/waste-game" element={<ProtectedRoute><WasteGame /></ProtectedRoute>} />
        <Route path="/water-game" element={<ProtectedRoute><WaterGame /></ProtectedRoute>} />
        <Route path="/plant-paradise" element={<ProtectedRoute><PlantParadise /></ProtectedRoute>} />
        <Route path="/eco-memory" element={<ProtectedRoute><EcoMemory /></ProtectedRoute>} />
        <Route path="/ecosystem-builder" element={<ProtectedRoute><EcosystemBuilder /></ProtectedRoute>} />
        <Route path="/carbon-calculator" element={<ProtectedRoute><CarbonCalculator /></ProtectedRoute>} />
        <Route path="/eco-word-scramble" element={<ProtectedRoute><EcoWordScramble /></ProtectedRoute>} />
        <Route path="/eco-quiz-wheel" element={<ProtectedRoute><EcoQuizWheel /></ProtectedRoute>} />
        <Route path="/eco-snake-game" element={<ProtectedRoute><EcoSnakeGame /></ProtectedRoute>} />
        <Route path="/climate-challenge" element={<ProtectedRoute><ClimateChallenge /></ProtectedRoute>} />
        <Route path="/quizzes" element={<ProtectedRoute><Quizzes /></ProtectedRoute>} />
        <Route path="/quiz/:id" element={<ProtectedRoute><QuizAttempt /></ProtectedRoute>} />
        <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Protected Teacher Routes */}
        <Route path="/teacher" element={<ProtectedRoute><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/create-quiz" element={<ProtectedRoute><CreateQuiz /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/pending-teachers" element={<ProtectedRoute><PendingTeachers /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><UserManagement /></ProtectedRoute>} />
        <Route path="/admin/schools" element={<ProtectedRoute><SuperAdminMonitoring /></ProtectedRoute>} />
        <Route path="/admin/assignments" element={<ProtectedRoute><StudentAssignment /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* 404 Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
