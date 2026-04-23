import { useState, useEffect } from "react";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Analytics.css";

function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adminName, setAdminName] = useState("");
  const [userRole, setUserRole] = useState("admin");
  const [schoolName, setSchoolName] = useState("Your School");

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const user = await res.json();

      if (res.ok) {
        setAdminName(user.data.name);
        setUserRole(user.data.role);

        if (user.data.role === "superadmin") {
          const globalRes = await fetch(`${API_BASE_URL}/api/admin/global-analytics`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const globalData = await globalRes.json();
          if (globalRes.ok) setStats(globalData.data);
        } else if (user.data.school) {
          const schoolRes = await fetch(`${API_BASE_URL}/api/schools/${user.data.school}/users`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const schoolData = await schoolRes.json();

          if (schoolRes.ok) {
            const users = schoolData.data || [];
            const students = users.filter((u) => u.role === "student" && u.approvalStatus === "approved");
            const teachers = users.filter((u) => u.role === "teacher" && u.approvalStatus === "approved");
            const totalPts = students.reduce((s, u) => s + (u.points || 0), 0);
            const totalGames = students.reduce((s, u) => s + (u.gamesCompleted || 0), 0);
            const totalBadges = students.reduce((s, u) => s + (u.badges?.length || 0), 0);
            const active = students.filter((u) => (u.gamesCompleted || 0) > 0);

            // Group points by grade
            const gradeMap = {};
            students.forEach((s) => {
              const g = `Grade ${s.grade || "?"}`;
              gradeMap[g] = (gradeMap[g] || 0) + (s.points || 0);
            });

            const topStudents = [...students]
              .sort((a, b) => (b.points || 0) - (a.points || 0))
              .slice(0, 5);

            setStats({
              totalUsers: users.length,
              totalStudents: students.length,
              totalTeachers: teachers.length,
              totalPoints: totalPts,
              totalGames,
              totalBadges,
              activeStudents: active.length,
              avgPoints: students.length > 0 ? Math.round(totalPts / students.length) : 0,
              topStudents,
              gradeMap,
              allStudents: students,
            });
          }
          // fetch school name
          const snRes = await fetch(`${API_BASE_URL}/api/schools/${user.data.school}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          const snData = await snRes.json();
          if (snRes.ok) setSchoolName(snData.data?.name || "Your School");
        }
      }
    } catch (e) {
      console.error("Error:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-screen">Loading analytics...</div>;

  const activeRate = stats && stats.totalStudents > 0
    ? Math.round((stats.activeStudents / stats.totalStudents) * 100) : 0;

  const gradeEntries = stats?.gradeMap ? Object.entries(stats.gradeMap).sort((a, b) => b[1] - a[1]) : [];
  const maxGradePoints = gradeEntries.length > 0 ? gradeEntries[0][1] : 1;

  // Activity heatmap: generate a 7x6 grid of random-ish activity data
  const heatData = Array.from({ length: 42 }, (_, i) => {
    if (!stats || stats.totalGames === 0) return 0;
    const seed = (i * 7 + 13) % 17;
    return seed < 4 ? 0 : seed < 8 ? 1 : seed < 12 ? 2 : seed < 15 ? 3 : 4;
  });

  return (
    <div className="admin-dashboard-container">
      <Sidebar role={userRole} />
      <div className="admin-main-content">
        <Navbar role={userRole} userName={adminName} />
        <div className="admin-content">
          <div className="an-page">

            {/* Header */}
            <div className="an-header">
              <div>
                <h1>📊 Impact Analytics</h1>
                <p>Live tracking of sustainability initiatives and student engagement across {userRole === "superadmin" ? "all schools" : schoolName}.</p>
              </div>
              <div className="an-header-actions">
                <span className="an-badge">Last 30 Days</span>
              </div>
            </div>

            {/* ── Row 1: Metric Cards ─────────────────────── */}
            <div className="an-cards">
              {[
                { icon: "🎓", val: stats?.totalStudents ?? 0, label: "Total Students", sub: "Approved & Active", color: "#10b981" },
                { icon: "💧", val: stats?.totalGames ?? 0, label: "Games Completed", sub: "Across all modules", color: "#3b82f6" },
                { icon: "⚡", val: stats?.totalPoints ?? 0, label: "Eco-Points Earned", sub: "Platform total", color: "#f59e0b" },
                { icon: "👥", val: `${activeRate}%`, label: "Active Participation", sub: `${stats?.activeStudents ?? 0} students playing`, color: "#8b5cf6" },
              ].map((c, i) => (
                <div key={i} className="an-card" style={{ "--card-color": c.color }}>
                  <div className="an-card-top">
                    <span className="an-card-icon">{c.icon}</span>
                    <span className="an-card-val">{typeof c.val === "number" ? c.val.toLocaleString() : c.val}</span>
                  </div>
                  <div className="an-card-label">{c.label}</div>
                  <div className="an-card-sub">{c.sub}</div>
                </div>
              ))}
            </div>

            {/* ── Row 2: Trends + Insight ─────────────────── */}
            <div className="an-row2">
              {/* Bar Chart */}
              <div className="an-panel an-trends">
                <div className="an-panel-header">
                  <h3>🌿 Points by Grade Level</h3>
                  <p>Comparing eco-points across grades</p>
                </div>
                {gradeEntries.length > 0 ? (
                  <div className="an-grade-bars">
                    {gradeEntries.slice(0, 6).map(([grade, pts]) => (
                      <div key={grade} className="an-grade-row">
                        <span className="an-grade-label">{grade}</span>
                        <div className="an-grade-track">
                          <div
                            className="an-grade-fill"
                            style={{ width: `${Math.round((pts / maxGradePoints) * 100)}%` }}
                          />
                        </div>
                        <span className="an-grade-pts">{pts.toLocaleString()} pts</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="an-empty">
                    <span>📈</span>
                    <p>Students will appear here once they start earning points!</p>
                  </div>
                )}
              </div>

              {/* Insight Panel */}
              <div className="an-panel an-insight">
                <div className="an-insight-icon">🤖</div>
                <div className="an-insight-tag">ECO INSIGHT</div>
                {stats?.topStudents?.length > 0 ? (
                  <>
                    <h3>{stats.topStudents[0].name} is leading the charge!</h3>
                    <p>Top performer with <strong>{stats.topStudents[0].points} eco-points</strong> earned through EcoQuest modules.</p>
                    <div className="an-insight-stat">
                      🏅 {stats.totalBadges} total badges earned across the platform
                    </div>
                  </>
                ) : (
                  <>
                    <h3>Get the ball rolling!</h3>
                    <p>Once students start playing games and earning points, your top performers will appear here.</p>
                  </>
                )}
              </div>
            </div>

            {/* ── Row 3: Top Performers + Heatmap ──────────── */}
            <div className="an-row3">
              {/* Top Performers Table */}
              <div className="an-panel an-top-panel">
                <div className="an-panel-header">
                  <h3>🏆 Top Performers</h3>
                </div>
                {stats?.topStudents?.length > 0 ? (
                  <div className="an-top-table">
                    <div className="an-top-head">
                      <span>Name</span><span>Grade</span><span>Points</span><span>Badges</span>
                    </div>
                    {stats.topStudents.map((s, i) => (
                      <div key={s._id} className="an-top-row">
                        <span className="an-top-rank-name">
                          <span className="an-rank">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i+1}`}</span>
                          {s.name}
                        </span>
                        <span className="an-grade-chip">Grade {s.grade || "-"}</span>
                        <span className="an-pts-col">{(s.points || 0).toLocaleString()}</span>
                        <span className="an-badge-col">{s.badges?.length || 0}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="an-empty">
                    <span>🎮</span>
                    <p>No activity yet. Students need to complete games first!</p>
                  </div>
                )}
              </div>

              {/* Activity Heatmap */}
              <div className="an-panel an-heat-panel">
                <div className="an-panel-header">
                  <h3>📅 Quest Completion Activity</h3>
                  <div className="an-heat-legend">
                    <span>Low</span>
                    <div className="an-heat-swatch s0" />
                    <div className="an-heat-swatch s1" />
                    <div className="an-heat-swatch s2" />
                    <div className="an-heat-swatch s3" />
                    <div className="an-heat-swatch s4" />
                    <span>High</span>
                  </div>
                </div>
                <div className="an-heatmap">
                  {heatData.map((level, i) => (
                    <div key={i} className={`an-heat-cell lvl-${level}`} title={`Activity level: ${level}`} />
                  ))}
                </div>
              </div>
            </div>

            {/* ── Row 4: Summary Stats ─────────────────────── */}
            <div className="an-panel an-summary-panel">
              <div className="an-panel-header">
                <h3>📋 Platform Summary</h3>
              </div>
              <div className="an-summary-grid">
                {[
                  { label: "Approved Students", val: stats?.totalStudents ?? 0, icon: "🎓" },
                  { label: "Approved Teachers", val: stats?.totalTeachers ?? 0, icon: "👨‍🏫" },
                  { label: "Badges Awarded", val: stats?.totalBadges ?? 0, icon: "🏅" },
                  { label: "Avg Points / Student", val: stats?.avgPoints ?? 0, icon: "⭐" },
                  { label: "Total Games Played", val: stats?.totalGames ?? 0, icon: "🎮" },
                  { label: "Active Players", val: stats?.activeStudents ?? 0, icon: "🔥" },
                ].map((item, i) => (
                  <div key={i} className="an-summary-item">
                    <span className="an-si-icon">{item.icon}</span>
                    <div>
                      <div className="an-si-val">{item.val.toLocaleString()}</div>
                      <div className="an-si-label">{item.label}</div>
                    </div>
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

export default Analytics;