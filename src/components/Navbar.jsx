import "./Navbar.css";

function Navbar({ role, userName = "User" }) {
  return (
    <nav className="navbar">
      {/* App Name */}
      <div className="navbar-brand">
        <h1>🌍 EcoQuest</h1>
      </div>

      {/* User Info */}
      <div className="navbar-user">
        <span className="user-role">
          {role === "superadmin" ? "Platform Owner" :
           role === "admin" ? "Admin" :
           role === "teacher" ? "Teacher" : 
           "Student"}
        </span>
        <span className="user-name">{userName}</span>
      </div>
    </nav>
  );
}

export default Navbar;