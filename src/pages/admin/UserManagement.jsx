import { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import "./UserManagement.css";

function UserManagement() {
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [adminData, setAdminData] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    grade: '',
    subject: ''
  });

  useEffect(() => {
    fetchAdminData();
    fetchUsers();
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
      console.error('Error:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // First get admin's school
      const meResponse = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const meData = await meResponse.json();
      
      if (!meResponse.ok || !meData.data.school) {
        setLoading(false);
        return;
      }
      
      const schoolId = meData.data.school;
      
      // Fetch users from same school
      const response = await fetch(`${API_BASE_URL}/api/schools/${schoolId}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        const all = data.data;
        const studentsList = all.filter(u => u.role === 'student');
        const teachersList = all.filter(u => u.role === 'teacher');
        setStudents(studentsList);
        setTeachers(teachersList);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('User created successfully');
        setShowAddModal(false);
        setFormData({ name: '', email: '', password: '', role: 'student', grade: '', subject: '' });
        fetchUsers();
      } else {
        const data = await response.json();
        alert(data.message);
      }
    } catch (error) {
      alert('Failed to create user');
    }
  };

  const handleViewUser = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        setSelectedUser(data.data);
        setShowViewModal(true);
      }
    } catch (error) {
      alert('Failed to fetch user details');
    }
  };

  const handleEditUser = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        setSelectedUser(data.data);
        setFormData({
          name: data.data.name,
          email: data.data.email,
          role: data.data.role,
          grade: data.data.grade || '',
          subject: data.data.subject || ''
        });
        setShowEditModal(true);
      }
    } catch (error) {
      alert('Failed to fetch user details');
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${selectedUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          role: formData.role,
          grade: formData.grade,
          subject: formData.subject
        })
      });
      
      if (response.ok) {
        alert('User updated successfully');
        setShowEditModal(false);
        fetchUsers();
      } else {
        const data = await response.json();
        alert(data.message);
      }
    } catch (error) {
      alert('Failed to update user');
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Delete ${userName}?`)) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${userId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.ok) {
        alert('User deleted successfully');
        fetchUsers();
      }
    } catch (error) {
      alert('Failed to delete user');
    }
  };

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <div className="admin-dashboard-container">
      <Sidebar role="admin" />

      <div className="admin-main-content">
        <Navbar role="admin" userName={adminData?.name || "Admin"} />

        <div className="admin-content">
          <div className="dashboard-header">
            <h1>User Management</h1>
            <button className="add-user-btn" onClick={() => setShowAddModal(true)}>
              + Add New User
            </button>
          </div>

          {/* Teachers Section */}
          <div className="user-management-section">
            <div className="section-header">
              <h3>Teachers ({teachers.length})</h3>
            </div>
            
            <div className="users-table">
              <div className="table-header" style={{gridTemplateColumns:'1.5fr 1.5fr 1fr 1fr 1fr'}}>
                <span>Name</span>
                <span>Email</span>
                <span>Subject</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {teachers.length === 0 && (
                <div style={{padding:'20px',textAlign:'center',color:'#94a3b8'}}>No teachers registered yet.</div>
              )}
              {teachers.map((teacher) => (
                <div key={teacher._id} className="table-row" style={{gridTemplateColumns:'1.5fr 1.5fr 1fr 1fr 1fr'}}>
                  <span className="user-name">{teacher.name}</span>
                  <span className="user-email">{teacher.email}</span>
                  <span>{teacher.subject || '-'}</span>
                  <span className={`user-status ${teacher.approvalStatus}`}>
                    {teacher.approvalStatus === 'approved' ? '✅ Approved' : teacher.approvalStatus === 'pending' ? '⏳ Pending' : '❌ Rejected'}
                  </span>
                  <span className="actions">
                    <button className="view-btn" onClick={() => handleViewUser(teacher._id)}>View</button>
                    <button className="delete-btn" onClick={() => handleDeleteUser(teacher._id, teacher.name)}>Delete</button>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Students Section */}
          <div className="user-management-section">
            <div className="section-header">
              <h3>Students ({students.length})</h3>
            </div>
            
            <div className="users-table">
              <div className="table-header" style={{gridTemplateColumns:'1.5fr 1.5fr 0.8fr 0.8fr 1fr 1fr'}}>
                <span>Name</span>
                <span>Email</span>
                <span>Grade</span>
                <span>Points</span>
                <span>Status</span>
                <span>Actions</span>
              </div>
              {students.length === 0 && (
                <div style={{padding:'20px',textAlign:'center',color:'#94a3b8'}}>No students registered yet.</div>
              )}
              {students.map((student) => (
                <div key={student._id} className="table-row" style={{gridTemplateColumns:'1.5fr 1.5fr 0.8fr 0.8fr 1fr 1fr'}}>
                  <span className="user-name">{student.name}</span>
                  <span className="user-email">{student.email}</span>
                  <span>Grade {student.grade || '-'}</span>
                  <span>⭐ {student.points || 0}</span>
                  <span className={`user-status ${student.approvalStatus}`}>
                    {student.approvalStatus === 'approved' ? '✅ Approved' : student.approvalStatus === 'pending' ? '⏳ Pending' : '❌ Rejected'}
                  </span>
                  <span className="actions">
                    <button className="view-btn" onClick={() => handleViewUser(student._id)}>View</button>
                    <button className="delete-btn" onClick={() => handleDeleteUser(student._id, student.name)}>Delete</button>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New User</h2>
            <form onSubmit={handleAddUser}>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
              
              {formData.role === 'student' && (
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({...formData, grade: e.target.value})}
                  required
                >
                  <option value="">Select Grade</option>
                  {[5,6,7,8,9,10,11,12].map(g => (
                    <option key={g} value={g}>Grade {g}</option>
                  ))}
                </select>
              )}
              
              {formData.role === 'teacher' && (
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              )}
              
              <div className="modal-actions">
                <button type="submit" className="submit-btn">Create User</button>
                <button type="button" className="cancel-btn" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View User Modal */}
      {showViewModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowViewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>User Details</h2>
            <div className="user-details">
              <p><strong>Name:</strong> {selectedUser.name}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Role:</strong> {selectedUser.role}</p>
              {selectedUser.grade && <p><strong>Grade:</strong> {selectedUser.grade}</p>}
              {selectedUser.subject && <p><strong>Subject:</strong> {selectedUser.subject}</p>}
              {selectedUser.points !== undefined && <p><strong>Points:</strong> {selectedUser.points}</p>}
              {selectedUser.approvalStatus && <p><strong>Status:</strong> {selectedUser.approvalStatus}</p>}
            </div>
            <button className="cancel-btn" onClick={() => setShowViewModal(false)}>Close</button>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Edit User</h2>
            <form onSubmit={handleUpdateUser}>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
              
              {formData.role === 'student' && (
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({...formData, grade: e.target.value})}
                >
                  <option value="">Select Grade</option>
                  {[5,6,7,8,9,10,11,12].map(g => (
                    <option key={g} value={g}>Grade {g}</option>
                  ))}
                </select>
              )}
              
              {formData.role === 'teacher' && (
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              )}
              
              <div className="modal-actions">
                <button type="submit" className="submit-btn">Update User</button>
                <button type="button" className="cancel-btn" onClick={() => setShowEditModal(false)}>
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

export default UserManagement;
