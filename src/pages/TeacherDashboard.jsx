import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./TeacherDashboard.css";

function TeacherDashboard() {
  const navigate = useNavigate();
  const [assignedStudents, setAssignedStudents] = useState([]);
  const [allSchoolStudents, setAllSchoolStudents] = useState([]);
  const [stats, setStats] = useState({
    totalAssigned: 0,
    averagePoints: 0,
    topPerformer: '-'
  });
  const [loading, setLoading] = useState(true);
  const [teacherData, setTeacherData] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchTeacherData();
  }, []);

  const fetchTeacherData = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      // Get teacher info
      const meResponse = await fetch(`${API_BASE_URL}/api/auth/me`, { headers });
      const meData = await meResponse.json();

      if (!meResponse.ok) return;

      setTeacherData(meData.data);
      const teacherId = meData.data._id;
      const school = meData.data.school;
      const schoolId = typeof school === 'object' ? school._id : school;

      if (!schoolId) {
        setLoading(false);
        return;
      }

      // Get all school users
      const usersResponse = await fetch(`${API_BASE_URL}/api/schools/${schoolId}/users`, { headers });
      const usersData = await usersResponse.json();

      if (usersResponse.ok) {
        const allStudents = (usersData.data || []).filter(u => u.role === 'student');
        setAllSchoolStudents(allStudents);

        // Filter students assigned to this teacher
        const myStudents = allStudents.filter(s => {
          const assignedTo = s.assignedTeacher;
          if (!assignedTo) return false;
          const assignedId = typeof assignedTo === 'object' ? assignedTo._id : assignedTo;
          return assignedId === teacherId;
        });

        setAssignedStudents(myStudents);

        const totalPoints = myStudents.reduce((sum, s) => sum + (s.points || 0), 0);
        const avgPoints = myStudents.length > 0 ? Math.round(totalPoints / myStudents.length) : 0;
        const topStudent = myStudents.length > 0
          ? myStudents.reduce((max, s) => (s.points || 0) > (max.points || 0) ? s : max, myStudents[0])
          : null;

        setStats({
          totalAssigned: myStudents.length,
          averagePoints: avgPoints,
          topPerformer: topStudent ? topStudent.name : '-'
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const displayStudents = showAll ? allSchoolStudents : assignedStudents;

  // Group students by grade
  const gradeGroups = {};
  displayStudents.forEach(s => {
    const g = s.grade || 'Unknown';
    if (!gradeGroups[g]) gradeGroups[g] = [];
    gradeGroups[g].push(s);
  });

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <div className="teacher-dashboard-container">
      <Sidebar role="teacher" />

      <div className="teacher-main-content">
        <Navbar role="teacher" userName={teacherData?.name || "Teacher"} />

        <div className="teacher-content">
          <div className="dashboard-header">
            <div>
              <h1>👨‍🏫 Teacher Dashboard</h1>
              <p>Welcome, {teacherData?.name}! {teacherData?.subject ? `Subject: ${teacherData.subject}` : ''}</p>
            </div>
          </div>

          <div className="summary-cards">
            <div className="summary-card">
              <div className="card-icon">👥</div>
              <div className="card-info">
                <h3>{stats.totalAssigned}</h3>
                <p>My Students</p>
              </div>
            </div>

            <div className="summary-card">
              <div className="card-icon">⭐</div>
              <div className="card-info">
                <h3>{stats.averagePoints}</h3>
                <p>Average Points</p>
              </div>
            </div>

            <div className="summary-card">
              <div className="card-icon">🏆</div>
              <div className="card-info">
                <h3>{stats.topPerformer}</h3>
                <p>Top Performer</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="teacher-actions">
            <button className="teacher-action-btn" onClick={() => navigate('/create-quiz')}>
              ✏️ Create Quiz
            </button>
            <button className="teacher-action-btn secondary" onClick={() => navigate('/reports')}>
              📈 View Reports
            </button>
          </div>

          {/* Student Performance */}
          <div className="performance-section">
            <div className="section-header">
              <h3>{showAll ? `All School Students (${allSchoolStudents.length})` : `My Assigned Students (${assignedStudents.length})`}</h3>
              <button className="toggle-view-btn" onClick={() => setShowAll(!showAll)}>
                {showAll ? '👤 Show My Students' : '👥 Show All'}
              </button>
            </div>

            {assignedStudents.length === 0 && !showAll ? (
              <div className="no-students">
                <span>📋</span>
                <h4>No students assigned yet</h4>
                <p>The school principal will assign students to you. Once assigned, you'll see them here.</p>
              </div>
            ) : displayStudents.length === 0 ? (
              <div className="no-students">
                <span>📋</span>
                <p>No students found in this school yet.</p>
              </div>
            ) : (
              Object.entries(gradeGroups).sort(([a], [b]) => a - b).map(([grade, students]) => (
                <div key={grade} className="grade-group">
                  <h4 className="grade-group-title">📚 Grade {grade} ({students.length} students)</h4>
                  <div className="performance-table">
                    <div className="table-header">
                      <span>Student Name</span>
                      <span>Points</span>
                      <span>Level</span>
                      <span>Badges</span>
                      <span>Games</span>
                    </div>
                    {students.sort((a, b) => (b.points || 0) - (a.points || 0)).map((student) => (
                      <div key={student._id} className="table-row">
                        <span className="student-name">{student.name}</span>
                        <span className="score">{student.points || 0}</span>
                        <span>Level {student.level || 1}</span>
                        <span>{student.badges?.length || 0} badges</span>
                        <span>{student.gamesCompleted || 0}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
