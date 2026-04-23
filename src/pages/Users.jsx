import { useNavigate } from "react-router-dom";
import "./Users.css";

function Users() {
  const navigate = useNavigate();

  const allUsers = [
    { id: 1, name: "Alex Johnson", email: "alex@school.com", role: "Student", joinDate: "Jan 2024", status: "Active" },
    { id: 2, name: "Sarah Wilson", email: "sarah@school.com", role: "Student", joinDate: "Jan 2024", status: "Active" },
    { id: 3, name: "Dr. Smith", email: "smith@school.com", role: "Teacher", joinDate: "Dec 2023", status: "Active" },
    { id: 4, name: "Mike Chen", email: "mike@school.com", role: "Student", joinDate: "Feb 2024", status: "Inactive" },
    { id: 5, name: "Prof. Davis", email: "davis@school.com", role: "Teacher", joinDate: "Nov 2023", status: "Active" },
    { id: 6, name: "Emma Brown", email: "emma@school.com", role: "Student", joinDate: "Jan 2024", status: "Active" },
    { id: 7, name: "John Admin", email: "admin@school.com", role: "Admin", joinDate: "Oct 2023", status: "Active" }
  ];

  return (
    <div className="users-page-container">
      <div className="users-header">
        <h1>👥 User Management</h1>
        <button className="back-btn" onClick={() => navigate("/admin")}>
          ← Back to Dashboard
        </button>
      </div>
      
      <div className="users-content">
        <div className="users-actions">
          <button className="add-btn">+ Add New User</button>
          <input type="text" placeholder="Search users..." className="search-input" />
        </div>
        
        <div className="users-table">
          <div className="table-header">
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Join Date</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          
          {allUsers.map((user) => (
            <div key={user.id} className="table-row">
              <span className="user-name">{user.name}</span>
              <span>{user.email}</span>
              <span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span>
              <span>{user.joinDate}</span>
              <span className={`status ${user.status.toLowerCase()}`}>{user.status}</span>
              <span className="actions">
                <button className="view-btn">View</button>
                <button className="edit-btn">Edit</button>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Users;