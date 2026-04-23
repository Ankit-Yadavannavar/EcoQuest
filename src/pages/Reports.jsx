import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Reports.css";

function Reports() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ avg: 0, top: "-", active: 0, total: 0 });
  const [teacherName, setTeacherName] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const user = await res.json();
      
      if (res.ok) setTeacherName(user.data.name);

      if (res.ok && user.data.school) {
        const schoolRes = await fetch(`${API_BASE_URL}/api/schools/${user.data.school}/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const schoolData = await schoolRes.json();

        if (schoolRes.ok) {
          const list = schoolData.data.filter((u) => u.role === "student");
          setStudents(list);

          const total = list.length;
          const totalPts = list.reduce((s, u) => s + (u.points || 0), 0);
          const avg = total > 0 ? Math.round(totalPts / total) : 0;
          const active = list.filter((u) => (u.gamesCompleted || 0) > 0).length;
          const top = total > 0
            ? list.reduce((m, u) => ((u.points || 0) > (m.points || 0) ? u : m), list[0]).name
            : "-";

          setStats({ avg, top, active, total });
        }
      }
    } catch (e) {
      console.error("Error:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-screen">Loading reports...</div>;

  const gradeGroups = {};
  students.forEach((s) => {
    const g = s.grade || "N/A";
    if (!gradeGroups[g]) gradeGroups[g] = [];
    gradeGroups[g].push(s);
  });

  return (
    <div className="admin-dashboard-container">
      <Sidebar role="teacher" />
      
      <div className="admin-main-content">
        <Navbar role="teacher" userName={teacherName || "Teacher"} />
        
        <div className="admin-content">
          <div className="reports-container">
            <div className="reports-header">
              <div>
                <h1>📊 Reports & Analytics</h1>
                <p>Monitor your students' progress and engagement</p>
              </div>
            </div>

      {/* Summary Cards */}
      <div className="report-summary">
        <div className="report-stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="report-stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-value">{stats.avg}</div>
          <div className="stat-label">Average Points</div>
        </div>
        <div className="report-stat-card">
          <div className="stat-icon">🎮</div>
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">Active Players</div>
        </div>
        <div className="report-stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-value-text">{stats.top}</div>
          <div className="stat-label">Top Performer</div>
        </div>
      </div>

      {/* Grade Breakdown */}
      <div className="report-section">
        <h3>📈 Performance by Grade</h3>
        <div className="grade-breakdown">
          {Object.entries(gradeGroups)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([grade, list]) => {
              const avgPts = Math.round(list.reduce((s, u) => s + (u.points || 0), 0) / list.length);
              const maxPts = Math.max(...list.map((u) => u.points || 0));
              const pct = maxPts > 0 ? Math.min(100, Math.round((avgPts / maxPts) * 100)) : 0;

              return (
                <div key={grade} className="grade-row">
                  <span className="grade-label">Grade {grade}</span>
                  <div className="grade-bar-bg">
                    <div className="grade-bar-fill" style={{ width: `${Math.max(8, pct)}%` }} />
                  </div>
                  <span className="grade-stat">{list.length} students • {avgPts} avg pts</span>
                </div>
              );
            })}
        </div>
      </div>

      {/* Student List */}
      <div className="report-section">
        <h3>👥 All Students ({students.length})</h3>
        <div className="student-table">
          <div className="table-header-row">
            <span>Name</span>
            <span>Grade</span>
            <span>Points</span>
            <span>Games</span>
            <span>Badges</span>
          </div>
          {students
            .sort((a, b) => (b.points || 0) - (a.points || 0))
            .map((s) => (
              <div key={s._id} className="table-data-row">
                <span className="s-name">{s.name}</span>
                <span>{s.grade || "-"}</span>
                <span className="s-points">{s.points || 0}</span>
                <span>{s.gamesCompleted || 0}</span>
                <span>{s.badges?.length || 0}</span>
              </div>
            ))}
        </div>
      </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;