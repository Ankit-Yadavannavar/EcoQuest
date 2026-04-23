import { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import "./UserManagement.css"; // Reusing the same grid CSS

function SuperAdminMonitoring() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adminData, setAdminData] = useState(null);
  
  // Drill-down state
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [schoolUsers, setSchoolUsers] = useState({ teachers: [], students: [] });
  const [loadingUsers, setLoadingUsers] = useState(false);

  // CRUD State
  const [showAddSchool, setShowAddSchool] = useState(false);
  const [newSchoolData, setNewSchoolData] = useState({ name: '', district: '' });

  useEffect(() => {
    fetchAdminData();
    fetchAllSchools();
  }, []);

  const fetchAdminData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setAdminData(data.data);
      }
    } catch (error) {
      console.error('Error fetching admin:', error);
    }
  };

  const fetchAllSchools = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/schools`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setSchools(data.data);
      }
    } catch (error) {
      console.error('Error fetching schools:', error);
    } finally {
      setLoading(false);
    }
  };

  const viewSchoolDetails = async (school) => {
    setSelectedSchool(school);
    setLoadingUsers(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/schools/${school._id}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        const teachers = data.data.filter(u => u.role === 'teacher');
        const students = data.data.filter(u => u.role === 'student');
        setSchoolUsers({ teachers, students });
      }
    } catch (error) {
      console.error('Error fetching school users:', error);
    } finally {
      setLoadingUsers(false);
    }
  };

  const closeDetails = () => {
    setSelectedSchool(null);
    setSchoolUsers({ teachers: [], students: [] });
  };

  const handleAddSchool = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/schools`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(newSchoolData)
      });
      if (response.ok) {
        alert('School added successfully!');
        setShowAddSchool(false);
        setNewSchoolData({ name: '', district: '' });
        fetchAllSchools();
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Failed to add school');
      }
    } catch (error) {
      alert('Error adding school');
    }
  };

  const handleDeleteSchool = async (schoolId, schoolName) => {
    if (!window.confirm(`Are you sure you want to completely delete ${schoolName}? This cannot be undone.`)) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/schools/${schoolId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        alert('School deleted successfully!');
        fetchAllSchools();
      } else {
        alert('Failed to delete school');
      }
    } catch (error) {
      alert('Error deleting school');
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete ${userName}?`)) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        alert('User deleted successfully!');
        viewSchoolDetails(selectedSchool); // Refresh drill-down
      } else {
        alert('Failed to delete user');
      }
    } catch (error) {
      alert('Error deleting user');
    }
  };

  if (loading) {
    return <div className="loading-screen">Loading Global Data...</div>;
  }

  return (
    <div className="admin-dashboard-container">
      <Sidebar role="superadmin" />

      <div className="admin-main-content">
        <Navbar role="superadmin" userName={adminData?.name || "Global Admin"} />

        <div className="admin-content">
          <div className="dashboard-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <div>
                <h1>{selectedSchool ? `Monitoring: ${selectedSchool.name}` : "Global School Monitoring"}</h1>
                {selectedSchool && (
                  <button 
                    className="add-user-btn" 
                    onClick={closeDetails} 
                    style={{ marginTop: '10px', background: '#64748b' }}
                  >
                    ← Back to All Schools
                  </button>
                )}
              </div>
              {!selectedSchool && (
                <button className="add-user-btn" onClick={() => setShowAddSchool(true)}>
                  + Add New School
                </button>
              )}
            </div>
          </div>

          {!selectedSchool ? (
            /* Schools Master List View */
            <div className="user-management-section">
              <div className="section-header">
                <h3>Registered Schools ({schools.length})</h3>
              </div>
              
              <div className="users-table">
                <div className="table-header" style={{ gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 1fr' }}>
                  <span>School Name</span>
                  <span>Principal Email</span>
                  <span>Teachers</span>
                  <span>Students</span>
                  <span>Pending</span>
                  <span>Actions</span>
                </div>
                
                {schools.map((school) => (
                  <div key={school._id} className="table-row" style={{ gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr 1fr' }}>
                    <span className="user-name">{school.name}</span>
                    <span className="user-email">{school.principal ? school.principal.email : 'No Principal Assigned'}</span>
                    <span>{school.teacherCount}</span>
                    <span>{school.studentCount}</span>
                    <span style={{ color: school.pendingCount > 0 ? '#f59e0b' : 'inherit', fontWeight: school.pendingCount > 0 ? 'bold' : 'normal' }}>
                      {school.pendingCount || 0}
                    </span>
                    <span className="actions">
                      <button className="view-btn" onClick={() => viewSchoolDetails(school)}>
                        View Details
                      </button>
                      <button className="delete-btn" onClick={() => handleDeleteSchool(school._id, school.name)}>
                        Delete
                      </button>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* School Drill-Down Detail View */
            <>
              {loadingUsers ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>Loading teachers and students...</div>
              ) : (
                <>
                  {/* Teachers Table (Read Only) */}
                  <div className="user-management-section">
                    <div className="section-header">
                      <h3>Teachers in {selectedSchool.name} ({schoolUsers.teachers.length})</h3>
                    </div>
                    
                    <div className="users-table">
                      <div className="table-header" style={{ gridTemplateColumns: '2fr 2.5fr 1.5fr 1fr 1fr' }}>
                        <span>Name</span>
                        <span>Email</span>
                        <span>Subject</span>
                        <span>Status</span>
                        <span>Actions</span>
                      </div>
                      
                      {schoolUsers.teachers.map((teacher) => (
                        <div key={teacher._id} className="table-row" style={{ gridTemplateColumns: '2fr 2.5fr 1.5fr 1fr 1fr' }}>
                          <span className="user-name">{teacher.name}</span>
                          <span className="user-email">{teacher.email}</span>
                          <span>{teacher.subject || '-'}</span>
                          <span className={`user-status ${teacher.approvalStatus}`}>
                            {teacher.approvalStatus}
                          </span>
                          <span className="actions">
                            <button className="delete-btn" onClick={() => handleDeleteUser(teacher._id, teacher.name)}>
                              Delete
                            </button>
                          </span>
                        </div>
                      ))}
                      {schoolUsers.teachers.length === 0 && (
                        <div style={{ padding: '20px', textAlign: 'center', color: '#6b7280' }}>No teachers active.</div>
                      )}
                    </div>
                  </div>

                  {/* Students Table (Read Only) */}
                  <div className="user-management-section">
                    <div className="section-header">
                      <h3>Students in {selectedSchool.name} ({schoolUsers.students.length})</h3>
                    </div>
                    
                    <div className="users-table">
                      <div className="table-header" style={{ gridTemplateColumns: '2fr 2.5fr 1fr 1fr 1fr 1fr' }}>
                        <span>Name</span>
                        <span>Email</span>
                        <span>Grade</span>
                        <span>Points</span>
                        <span>Status</span>
                        <span>Actions</span>
                      </div>
                      
                      {schoolUsers.students.map((student) => (
                        <div key={student._id} className="table-row" style={{ gridTemplateColumns: '2fr 2.5fr 1fr 1fr 1fr 1fr' }}>
                          <span className="user-name">{student.name}</span>
                          <span className="user-email">{student.email}</span>
                          <span>Grade {student.grade || '-'}</span>
                          <span>{student.points || 0}</span>
                          <span className={`user-status ${student.approvalStatus}`}>
                            {student.approvalStatus}
                          </span>
                          <span className="actions">
                            <button className="delete-btn" onClick={() => handleDeleteUser(student._id, student.name)}>
                              Delete
                            </button>
                          </span>
                        </div>
                      ))}
                      {schoolUsers.students.length === 0 && (
                        <div style={{ padding: '20px', textAlign: 'center', color: '#6b7280' }}>No students active.</div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Add School Modal */}
      {showAddSchool && (
        <div className="modal-overlay" onClick={() => setShowAddSchool(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Register New School</h2>
            <form onSubmit={handleAddSchool}>
              <input
                type="text"
                placeholder="School Name (e.g., Demo High School)"
                value={newSchoolData.name}
                onChange={(e) => setNewSchoolData({...newSchoolData, name: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="District (e.g., Bengaluru)"
                value={newSchoolData.district}
                onChange={(e) => setNewSchoolData({...newSchoolData, district: e.target.value})}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="submit-btn" style={{ background: 'var(--primary-600)' }}>Create School</button>
                <button type="button" className="cancel-btn" onClick={() => setShowAddSchool(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SuperAdminMonitoring;
