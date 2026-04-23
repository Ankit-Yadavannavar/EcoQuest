import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from "../../config";
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import './PendingTeachers.css';

function PendingTeachers() {
  const navigate = useNavigate();
  const [pendingTeachers, setPendingTeachers] = useState([]);
  const [pendingStudents, setPendingStudents] = useState([]);
  const [pendingAdmins, setPendingAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('students');
  const [adminData, setAdminData] = useState(null);

  const role = localStorage.getItem('role') || 'admin';

  useEffect(() => {
    if (role === 'superadmin') setActiveTab('admins');
    fetchAll();
  }, [role]);

  const fetchAll = async () => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const [meRes, ptRes, psRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/auth/me`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/pending-teachers`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/pending-students`, { headers }),
      ]);

      const [meData, ptData, psData] = await Promise.all([
        meRes.json(), ptRes.json(), psRes.json()
      ]);

      if (meRes.ok) setAdminData(meData.data);
      if (ptRes.ok) setPendingTeachers(ptData.data || []);
      if (psRes.ok) setPendingStudents(psData.data || []);

      // Only superadmin sees pending admins
      if (role === 'superadmin') {
        const paRes = await fetch(`${API_BASE_URL}/api/admin/pending-admins`, { headers });
        const paData = await paRes.json();
        if (paRes.ok) setPendingAdmins(paData.data || []);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId, userName, userRole) => {
    let payload = {};
    if (userRole === 'teacher') {
      const gradesStr = window.prompt(`Assign grades to ${userName} (comma separated, e.g. 5,6,7):`);
      if (!gradesStr) return; // User cancelled
      const assignedGrades = gradesStr.split(',').map(g => parseInt(g.trim())).filter(g => !isNaN(g) && g >= 5 && g <= 12);
      if (assignedGrades.length === 0) {
        alert("Valid grades between 5 and 12 are required to approve a Teacher!");
        return;
      }
      payload = { assignedGrades };
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/approve-user/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        alert(`✅ ${userName} approved!`);
        fetchAll();
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to approve');
      }
    } catch (error) {
      alert('Failed to approve');
    }
  };

  const handleReject = async (userId, userName) => {
    const reason = prompt(`Rejection reason for ${userName}:`);
    if (!reason) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/reject-user/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ reason })
      });
      if (response.ok) {
        alert(`${userName} rejected`);
        fetchAll();
      }
    } catch (error) {
      alert('Failed to reject');
    }
  };

  const totalPending = pendingStudents.length + pendingTeachers.length + pendingAdmins.length;

  if (loading) return <div className="loading-screen">Loading...</div>;

  return (
    <div className="admin-dashboard-container">
      <Sidebar role={role} />

      <div className="admin-main-content">
        <Navbar role={role} userName={adminData?.name || 'Admin'} />

        <div className="admin-content">
          <div className="pt-header">
            <div>
              <h1>⏳ Pending Approvals</h1>
              <p>{totalPending} total pending {totalPending === 1 ? 'user' : 'users'}</p>
            </div>
            <button className="pt-back-btn" onClick={() => navigate('/admin')}>← Dashboard</button>
          </div>

          {/* Tabs */}
          <div className="pt-tabs">
            {role !== 'superadmin' && (
              <>
                <button className={`pt-tab ${activeTab === 'students' ? 'active' : ''}`} onClick={() => setActiveTab('students')}>
                  🎓 Students ({pendingStudents.length})
                </button>
                <button className={`pt-tab ${activeTab === 'teachers' ? 'active' : ''}`} onClick={() => setActiveTab('teachers')}>
                  👨‍🏫 Teachers ({pendingTeachers.length})
                </button>
              </>
            )}
            {role === 'superadmin' && (
              <button className={`pt-tab ${activeTab === 'admins' ? 'active' : ''}`} onClick={() => setActiveTab('admins')}>
                🏫 Principals ({pendingAdmins.length})
              </button>
            )}
          </div>

          {/* Student Approvals */}
          {activeTab === 'students' && (
            pendingStudents.length === 0 ? (
              <div className="pt-empty">✅ No pending student approvals</div>
            ) : (
              <div className="pt-grid">
                {pendingStudents.map(student => (
                  <div key={student._id} className="pt-card">
                    <div className="pt-card-info">
                      <h3>🎓 {student.name}</h3>
                      <p>📧 {student.email}</p>
                      <p>📚 Grade {student.grade} {student.section ? `• Section ${student.section}` : ''}</p>
                      <p>🏫 {student.school?.name || 'School not set'}</p>
                      <p className="pt-date">📅 {new Date(student.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="pt-card-actions">
                      <button className="pt-approve" onClick={() => handleApprove(student._id, student.name, 'student')}>✅ Approve</button>
                      <button className="pt-reject" onClick={() => handleReject(student._id, student.name)}>❌ Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Teacher Approvals */}
          {activeTab === 'teachers' && (
            pendingTeachers.length === 0 ? (
              <div className="pt-empty">✅ No pending teacher approvals</div>
            ) : (
              <div className="pt-grid">
                {pendingTeachers.map(teacher => (
                  <div key={teacher._id} className="pt-card">
                    <div className="pt-card-info">
                      <h3>👨‍🏫 {teacher.name}</h3>
                      <p>📧 {teacher.email}</p>
                      <p>📖 {teacher.subject || 'Subject not set'}</p>
                      <p>🏫 {teacher.school?.name || 'School not set'}</p>
                      <p className="pt-date">📅 {new Date(teacher.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="pt-card-actions">
                      <button className="pt-approve" onClick={() => handleApprove(teacher._id, teacher.name, 'teacher')}>✅ Approve</button>
                      <button className="pt-reject" onClick={() => handleReject(teacher._id, teacher.name)}>❌ Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* Admin/Principal Approvals (superadmin only) */}
          {activeTab === 'admins' && role === 'superadmin' && (
            pendingAdmins.length === 0 ? (
              <div className="pt-empty">✅ No pending principal approvals</div>
            ) : (
              <div className="pt-grid">
                {pendingAdmins.map(admin => (
                  <div key={admin._id} className="pt-card pt-admin-card">
                    <div className="pt-card-info">
                      <h3>🏫 {admin.name}</h3>
                      <p>📧 {admin.email}</p>
                      <p>🏫 {admin.school?.name || 'School not set'}</p>
                      <p>📍 {admin.school?.address?.district || ''}</p>
                      <p className="pt-date">📅 {new Date(admin.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="pt-card-actions">
                      <button className="pt-approve" onClick={() => handleApprove(admin._id, admin.name, 'admin')}>✅ Approve</button>
                      <button className="pt-reject" onClick={() => handleReject(admin._id, admin.name)}>❌ Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default PendingTeachers;
