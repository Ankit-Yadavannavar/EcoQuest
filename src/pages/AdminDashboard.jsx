import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 0, totalTeachers: 0,
    pendingStudents: 0, pendingTeachers: 0,
    assignedStudents: 0, unassignedStudents: 0
  });
  const [loading, setLoading] = useState(true);
  const [adminData, setAdminData] = useState(null);
  const [pendingStudents, setPendingStudents] = useState([]);
  const [pendingTeachers, setPendingTeachers] = useState([]);

  // ─── Modal State ────────────────────────────────────────
  const [toast, setToast] = useState(null);          // { type: 'success'|'error', msg }
  const [rejectModal, setRejectModal] = useState(null); // { userId, name }
  const [rejectReason, setRejectReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  // ─── Nature Module State ────────────────────────────────
  const environmentalQuotes = [
    { text: "The Earth is what we all have in common.", author: "Wendell Berry" },
    { text: "What we are doing to the forests of the world is but a mirror reflection of what we are doing to ourselves.", author: "Mahatma Gandhi" },
    { text: "Nature is not a place to visit. It is home.", author: "Gary Snyder" },
    { text: "The environment is where we all meet; where all have a mutual interest.", author: "Lady Bird Johnson" },
    { text: "Look deep into nature, and then you will understand everything better.", author: "Albert Einstein" },
    { text: "Earth provides enough to satisfy every man's needs, but not every man's greed.", author: "Mahatma Gandhi" }
  ];
  const [dailyQuote, setDailyQuote] = useState(environmentalQuotes[0]);

  useEffect(() => { 
    fetchAll();
    const rand = Math.floor(Math.random() * environmentalQuotes.length);
    setDailyQuote(environmentalQuotes[rand]);
  }, []);

  // Auto-dismiss toast after 3 s
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const showToast = (type, msg) => setToast({ type, msg });

  const fetchAll = async () => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [meRes, statsRes, psRes, ptRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/auth/me`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/stats`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/pending-students`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/pending-teachers`, { headers }),
      ]);
      const [meData, statsData, psData, ptData] = await Promise.all([
        meRes.json(), statsRes.json(), psRes.json(), ptRes.json()
      ]);
      if (meRes.ok) setAdminData(meData.data);
      if (statsRes.ok) setStats(statsData.data);
      if (psRes.ok) setPendingStudents(psData.data || []);
      if (ptRes.ok) setPendingTeachers(ptData.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId, name) => {
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/approve-user/${userId}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        showToast('success', `✅ ${name} has been approved successfully!`);
        fetchAll();
      } else {
        showToast('error', `Failed to approve ${name}. Please try again.`);
      }
    } catch (error) {
      showToast('error', 'Server error. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const openRejectModal = (userId, name) => {
    setRejectReason('');
    setRejectModal({ userId, name });
  };

  const handleRejectConfirm = async () => {
    if (!rejectReason.trim()) return;
    setActionLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/reject-user/${rejectModal.userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ reason: rejectReason })
      });
      if (response.ok) {
        showToast('success', `${rejectModal.name}'s registration has been rejected.`);
        setRejectModal(null);
        fetchAll();
      } else {
        showToast('error', 'Failed to reject. Please try again.');
      }
    } catch (error) {
      showToast('error', 'Server error. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const role = localStorage.getItem('role') || 'admin';
  if (loading) return <div className="loading-screen">Loading...</div>;

  return (
    <div className="admin-dashboard-container">
      <Sidebar role={role} />

      <div className="admin-main-content">
        <Navbar role={role} userName={adminData?.name || "Admin"} />

        <div className="admin-content">

          {/* ─── Toast Notification ─────────────────────── */}
          {toast && (
            <div className={`admin-toast admin-toast-${toast.type}`}>
              {toast.msg}
              <button className="toast-close" onClick={() => setToast(null)}>×</button>
            </div>
          )}

          {/* ─── Reject Modal ────────────────────────────── */}
          {rejectModal && (
            <div className="modal-overlay" onClick={() => setRejectModal(null)}>
              <div className="modal-card" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>❌ Reject Registration</h3>
                  <button className="modal-close" onClick={() => setRejectModal(null)}>×</button>
                </div>
                <p className="modal-body">
                  You're rejecting <strong>{rejectModal.name}</strong>'s registration.
                  Please provide a reason so they understand why.
                </p>
                <textarea
                  className="modal-textarea"
                  placeholder="Enter rejection reason (e.g. Not a student of this school)"
                  value={rejectReason}
                  onChange={e => setRejectReason(e.target.value)}
                  rows={3}
                />
                <div className="modal-actions">
                  <button className="modal-btn cancel" onClick={() => setRejectModal(null)}>
                    Cancel
                  </button>
                  <button
                    className="modal-btn reject"
                    onClick={handleRejectConfirm}
                    disabled={!rejectReason.trim() || actionLoading}
                  >
                    {actionLoading ? 'Rejecting...' : 'Confirm Rejection'}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="dashboard-header">
            <h1>{role === 'superadmin' ? '🔷 Platform Owner Dashboard' : '🏫 Principal Dashboard'}</h1>
            <p>{role === 'superadmin' ? 'Manage all schools and approve principals' : `Welcome, ${adminData?.name}! Manage your school.`}</p>
          </div>

          {/* Stats Cards */}
          <div className="summary-cards">
            <div className="summary-card" onClick={() => navigate(role === 'superadmin' ? '/admin/schools' : '/admin/users')}>
              <div className="card-icon">🎓</div>
              <div className="card-info"><h3>{stats.totalStudents}</h3><p>Approved Students</p></div>
            </div>
            <div className="summary-card" onClick={() => navigate(role === 'superadmin' ? '/admin/schools' : '/admin/users')}>
              <div className="card-icon">👨‍🏫</div>
              <div className="card-info"><h3>{stats.totalTeachers}</h3><p>Approved Teachers</p></div>
            </div>
            <div className="summary-card card-warning" onClick={() => navigate('/admin/pending-teachers')}>
              <div className="card-icon">⏳</div>
              <div className="card-info">
                <h3>{role === 'superadmin' ? (stats.pendingAdmins || 0) : (stats.pendingStudents + stats.pendingTeachers)}</h3>
                <p>Pending Approvals</p>
              </div>
            </div>
            <div className="summary-card" onClick={() => navigate('/admin/assignments')}>
              <div className="card-icon">🔗</div>
              <div className="card-info"><h3>{stats.unassignedStudents}</h3><p>Unassigned Students</p></div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="admin-actions">
            <button className="admin-action-btn purple" onClick={() => navigate('/admin/pending-teachers')}>
              📝 Pending Approvals
            </button>
            {role !== 'superadmin' && (
              <button className="admin-action-btn green" onClick={() => navigate('/admin/assignments')}>
                🔗 Manage Assignments
              </button>
            )}
            {role === 'superadmin' ? (
              <button className="admin-action-btn blue" onClick={() => navigate('/admin/schools')}>
                🏫 Manage Schools
              </button>
            ) : (
              <button className="admin-action-btn blue" onClick={() => navigate('/admin/users')}>
                👥 Manage Users
              </button>
            )}
          </div>

          {/* Pending Students */}
          {role !== 'superadmin' && pendingStudents.length > 0 && (
            <div className="pending-section">
              <h3>⏳ Pending Students ({pendingStudents.length})</h3>
              <div className="pending-list">
                {pendingStudents.slice(0, 5).map(student => (
                  <div key={student._id} className="pending-item">
                    <div className="pending-avatar">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="pending-info">
                      <span className="pending-name">{student.name}</span>
                      <span className="pending-detail">
                        Grade {student.grade}{student.section ? ` • Sec ${student.section}` : ''} • {student.email}
                      </span>
                    </div>
                    <div className="pending-actions">
                      <button
                        className="approve-btn"
                        onClick={() => handleApprove(student._id, student.name)}
                        disabled={actionLoading}
                        title="Approve"
                      >
                        ✓ Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => openRejectModal(student._id, student.name)}
                        disabled={actionLoading}
                        title="Reject"
                      >
                        ✕ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {pendingStudents.length > 5 && (
                <button className="view-all-btn" onClick={() => navigate('/admin/pending-teachers')}>
                  View all {pendingStudents.length} pending students →
                </button>
              )}
            </div>
          )}

          {/* Pending Teachers */}
          {role !== 'superadmin' && pendingTeachers.length > 0 && (
            <div className="pending-section">
              <h3>⏳ Pending Teachers ({pendingTeachers.length})</h3>
              <div className="pending-list">
                {pendingTeachers.slice(0, 5).map(teacher => (
                  <div key={teacher._id} className="pending-item">
                    <div className="pending-avatar">
                      {teacher.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="pending-info">
                      <span className="pending-name">{teacher.name}</span>
                      <span className="pending-detail">{teacher.subject || 'General'} • {teacher.email}</span>
                    </div>
                    <div className="pending-actions">
                      <button
                        className="approve-btn"
                        onClick={() => handleApprove(teacher._id, teacher.name)}
                        disabled={actionLoading}
                      >
                        ✓ Approve
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => openRejectModal(teacher._id, teacher.name)}
                        disabled={actionLoading}
                      >
                        ✕ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {pendingTeachers.length > 5 && (
                <button className="view-all-btn" onClick={() => navigate('/admin/pending-teachers')}>
                  View all {pendingTeachers.length} pending teachers →
                </button>
              )}
            </div>
          )}
          {role !== 'superadmin' && pendingStudents.length === 0 && pendingTeachers.length === 0 && (
            <div className="no-pending">
              <span>🎉</span>
              <h4>All caught up!</h4>
              <p>No pending approvals — everyone has been reviewed.</p>
            </div>
          )}

          {/* Inspirational Nature Graphic (Fills blank space) */}
          {role === 'superadmin' && (
            <div style={{
              marginTop: '40px',
              borderRadius: '16px',
              overflow: 'hidden',
              position: 'relative',
              height: '300px',
              backgroundImage: 'url("https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1600")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to right, rgba(6, 78, 59, 0.85), rgba(16, 185, 129, 0.4))',
                display: 'flex', flexDirection: 'column', 
                justifyContent: 'center', padding: '40px'
              }}>
                <h2 style={{ color: 'white', fontSize: '2rem', fontStyle: 'italic', fontWeight: '300', maxWidth: '800px', lineHeight: '1.4', marginBottom: '16px' }}>
                  "{dailyQuote.text}"
                </h2>
                <p style={{ color: '#a7f3d0', fontSize: '1.1rem', fontWeight: '600', letterSpacing: '0.05em' }}>
                  — {dailyQuote.author}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
