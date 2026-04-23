import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../config';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import './StudentAssignment.css';

function StudentAssignment() {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [unassigned, setUnassigned] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [adminData, setAdminData] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [activeTab, setActiveTab] = useState('assign');

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const [meRes, unRes, assignRes, teacherRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/auth/me`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/unassigned-students`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/assignments`, { headers }),
        fetch(`${API_BASE_URL}/api/admin/teachers`, { headers }),
      ]);

      const [meData, unData, assignData, teacherData] = await Promise.all([
        meRes.json(), unRes.json(), assignRes.json(), teacherRes.json()
      ]);

      if (meRes.ok) setAdminData(meData.data);
      if (unRes.ok) setUnassigned(unData.data || []);
      if (assignRes.ok) setAssignments(assignData.data || []);
      if (teacherRes.ok) {
        const approved = (teacherData.data || []).filter(t => t.approvalStatus === 'approved');
        setTeachers(approved);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleStudent = (studentId) => {
    setSelectedStudents(prev =>
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const selectAll = () => {
    const filtered = filteredUnassigned();
    if (selectedStudents.length === filtered.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(filtered.map(s => s._id));
    }
  };

  const handleBulkAssign = async () => {
    if (selectedStudents.length === 0 || !selectedTeacher) {
      setFeedback('⚠️ Please select students and a teacher');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/bulk-assign`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ studentIds: selectedStudents, teacherId: selectedTeacher })
      });

      const data = await response.json();
      if (response.ok) {
        setFeedback(`✅ ${data.data.modifiedCount} students assigned successfully!`);
        setSelectedStudents([]);
        setSelectedTeacher('');
        fetchAll();
      } else {
        setFeedback(`❌ ${data.message}`);
      }
    } catch (error) {
      setFeedback('❌ Failed to assign students');
    }

    setTimeout(() => setFeedback(''), 3000);
  };

  const handleRemoveAssignment = async (studentId, studentName) => {
    if (!window.confirm(`Remove assignment for ${studentName}?`)) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/admin/remove-assignment/${studentId}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        setFeedback(`✅ Assignment removed for ${studentName}`);
        fetchAll();
      }
    } catch (error) {
      setFeedback('❌ Failed to remove assignment');
    }

    setTimeout(() => setFeedback(''), 3000);
  };

  const filteredUnassigned = () => {
    if (!gradeFilter) return unassigned;
    return unassigned.filter(s => s.grade === parseInt(gradeFilter));
  };

  if (loading) return <div className="loading-screen">Loading...</div>;

  return (
    <div className="admin-dashboard-container">
      <Sidebar role="admin" />

      <div className="admin-main-content">
        <Navbar role="admin" userName={adminData?.name || 'Admin'} />

        <div className="admin-content">
          <div className="sa-header">
            <div>
              <h1>👥 Student-Teacher Assignment</h1>
              <p>Assign students to their respective teachers</p>
            </div>
            <div className="sa-summary">
              <div className="sa-summary-item">
                <span className="sa-num">{unassigned.length}</span>
                <span className="sa-label">Unassigned</span>
              </div>
              <div className="sa-summary-item sa-assigned">
                <span className="sa-num">{assignments.reduce((sum, a) => sum + a.studentCount, 0)}</span>
                <span className="sa-label">Assigned</span>
              </div>
              <div className="sa-summary-item sa-teachers">
                <span className="sa-num">{teachers.length}</span>
                <span className="sa-label">Teachers</span>
              </div>
            </div>
          </div>

          {feedback && <div className="sa-feedback">{feedback}</div>}

          <div className="sa-tabs">
            <button className={`sa-tab ${activeTab === 'assign' ? 'active' : ''}`} onClick={() => setActiveTab('assign')}>
              📋 Assign Students
            </button>
            <button className={`sa-tab ${activeTab === 'view' ? 'active' : ''}`} onClick={() => setActiveTab('view')}>
              👁️ View Assignments
            </button>
          </div>

          {activeTab === 'assign' && (
            <div className="sa-assign-section">
              {/* Controls */}
              <div className="sa-controls">
                <div className="sa-filter">
                  <label>Filter by Grade:</label>
                  <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
                    <option value="">All Grades</option>
                    {[5,6,7,8,9,10,11,12].map(g => (
                      <option key={g} value={g}>Grade {g}</option>
                    ))}
                  </select>
                </div>

                <div className="sa-assign-to">
                  <label>Assign to Teacher:</label>
                  <select value={selectedTeacher} onChange={(e) => setSelectedTeacher(e.target.value)}>
                    <option value="">Select Teacher</option>
                    {teachers.map(t => (
                      <option key={t._id} value={t._id}>{t.name} ({t.subject || 'General'})</option>
                    ))}
                  </select>
                </div>

                <button
                  className="sa-assign-btn"
                  onClick={handleBulkAssign}
                  disabled={selectedStudents.length === 0 || !selectedTeacher}
                >
                  ✅ Assign {selectedStudents.length} Student{selectedStudents.length !== 1 ? 's' : ''}
                </button>
              </div>

              {/* Student List */}
              {filteredUnassigned().length === 0 ? (
                <div className="sa-empty">
                  <span>🎉</span>
                  <p>All students are assigned! Great job, Principal.</p>
                </div>
              ) : (
                <>
                  <div className="sa-select-all">
                    <label>
                      <input
                        type="checkbox"
                        checked={selectedStudents.length === filteredUnassigned().length && filteredUnassigned().length > 0}
                        onChange={selectAll}
                      />
                      Select All ({filteredUnassigned().length})
                    </label>
                  </div>

                  <div className="sa-students-grid">
                    {filteredUnassigned().map(student => (
                      <div
                        key={student._id}
                        className={`sa-student-card ${selectedStudents.includes(student._id) ? 'selected' : ''}`}
                        onClick={() => toggleStudent(student._id)}
                      >
                        <div className="sa-student-check">
                          <input type="checkbox" checked={selectedStudents.includes(student._id)} readOnly />
                        </div>
                        <div className="sa-student-info">
                          <h4>{student.name}</h4>
                          <span className="sa-student-grade">Grade {student.grade} {student.section ? `• Section ${student.section}` : ''}</span>
                          <span className="sa-student-email">{student.email}</span>
                        </div>
                        <div className="sa-student-stats">
                          <span>⭐ {student.points || 0}</span>
                          <span>Lv {student.level || 1}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'view' && (
            <div className="sa-view-section">
              {assignments.length === 0 ? (
                <div className="sa-empty">
                  <span>📋</span>
                  <p>No assignments yet. Go to "Assign Students" tab to start.</p>
                </div>
              ) : (
                assignments.map(group => (
                  <div key={group.teacher._id} className="sa-teacher-group">
                    <div className="sa-teacher-header">
                      <div className="sa-teacher-info">
                        <h3>👨‍🏫 {group.teacher.name}</h3>
                        <span>{group.teacher.email} • {group.teacher.subject || 'General'}</span>
                      </div>
                      <span className="sa-student-count">{group.studentCount} students</span>
                    </div>

                    {group.students.length === 0 ? (
                      <p className="sa-no-students">No students assigned yet</p>
                    ) : (
                      <div className="sa-assigned-list">
                        {group.students.map(student => (
                          <div key={student._id} className="sa-assigned-student">
                            <div className="sa-as-info">
                              <span className="sa-as-name">{student.name}</span>
                              <span className="sa-as-grade">Grade {student.grade}</span>
                            </div>
                            <div className="sa-as-stats">
                              <span>⭐ {student.points || 0}</span>
                              <button
                                className="sa-remove-btn"
                                onClick={() => handleRemoveAssignment(student._id, student.name)}
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentAssignment;
