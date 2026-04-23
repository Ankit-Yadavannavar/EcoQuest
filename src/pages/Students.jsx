import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Students.css";

function Students() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [teacherData, setTeacherData] = useState(null);

  useEffect(() => {
    fetchTeacherData();
    fetchStudents();
  }, []);

  const fetchTeacherData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) {
        setTeacherData(data.data);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/teacher/students`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        setStudents(data.data);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewStudent = async (studentId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/api/users/${studentId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (response.ok) {
        setSelectedStudent(data.data);
        setShowModal(true);
      }
    } catch (error) {
      alert('Failed to fetch student details');
    }
  };

  if (loading) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <Sidebar role="teacher" />
      
      <div className="main-content">
        <Navbar role="teacher" userName={teacherData?.name || "Teacher"} />
        
        <div className="students-container">
          <div className="students-header">
            <h1>👥 My Students</h1>
            <p>Total Students: {students.length}</p>
          </div>
          
          {students.length === 0 ? (
            <div className="no-students">
              <p>No students found in your school.</p>
            </div>
          ) : (
            <div className="students-table">
              <div className="table-header">
                <span>Name</span>
                <span>Email</span>
                <span>Grade</span>
                <span>Points</span>
                <span>Level</span>
                <span>Actions</span>
              </div>
              
              {students.map((student) => (
                <div key={student._id} className="table-row">
                  <span className="student-name">{student.name}</span>
                  <span className="student-email">{student.email}</span>
                  <span>Grade {student.grade || '-'}</span>
                  <span className="student-points">{student.points || 0}</span>
                  <span>Level {student.level || 1}</span>
                  <span className="actions">
                    <button 
                      className="view-btn"
                      onClick={() => handleViewStudent(student._id)}
                    >
                      View
                    </button>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* View Student Modal */}
      {showModal && selectedStudent && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Student Details</h2>
            <div className="student-details">
              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>Email:</strong> {selectedStudent.email}</p>
              <p><strong>Grade:</strong> {selectedStudent.grade || 'Not set'}</p>
              <p><strong>Points:</strong> {selectedStudent.points || 0}</p>
              <p><strong>Level:</strong> {selectedStudent.level || 1}</p>
              <p><strong>Games Completed:</strong> {selectedStudent.gamesCompleted || 0}</p>
              {selectedStudent.badges && selectedStudent.badges.length > 0 && (
                <div className="badges-section">
                  <strong>Badges:</strong>
                  <div className="badges-display">
                    {selectedStudent.badges.map((badge, index) => (
                      <span key={index} className="badge-item">{badge}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;