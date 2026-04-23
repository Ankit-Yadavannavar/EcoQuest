import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const studentMenu = [
    { name: "Home", icon: "🏠", path: "/student-home" },
    { name: "Dashboard", icon: "📊", path: "/student" },
    { name: "Games", icon: "🎮", path: "/games" },
    { name: "Quizzes", icon: "📝", path: "/quizzes" },
    { name: "Leaderboard", icon: "🏆", path: "/leaderboard" },
    { name: "Profile", icon: "👤", path: "/profile" },
    { name: "Logout", icon: "🚪", path: "/logout" }
  ];

  const teacherMenu = [
    { name: "Dashboard", icon: "📊", path: "/teacher" },
    { name: "Create Quiz", icon: "✏️", path: "/create-quiz" },
    { name: "Students", icon: "👥", path: "/students" },
    { name: "Reports", icon: "📈", path: "/reports" },
    { name: "Profile", icon: "👤", path: "/profile" },
    { name: "Logout", icon: "🚪", path: "/logout" }
  ];

  const adminMenu = [
    { name: "Dashboard", icon: "📊", path: "/admin" },
    { name: "Users", icon: "👥", path: "/admin/users" },
    { name: "Assignments", icon: "🔗", path: "/admin/assignments" },
    { name: "Pending", icon: "⏳", path: "/admin/pending-teachers" },
    { name: "Analytics", icon: "📈", path: "/analytics" },
    { name: "Settings", icon: "⚙️", path: "/settings" },
    { name: "Logout", icon: "🚪", path: "/logout" }
  ];

  const superadminMenu = [
    { name: "Dashboard", icon: "🔷", path: "/admin" },
    { name: "Schools & Users", icon: "🏫", path: "/admin/schools" },
    { name: "Pending Admins", icon: "⏳", path: "/admin/pending-teachers" },
    { name: "Analytics", icon: "📈", path: "/analytics" },
    { name: "Settings", icon: "⚙️", path: "/settings" },
    { name: "Logout", icon: "🚪", path: "/logout" }
  ];

  const getMenu = () => {
    switch (role) {
      case 'teacher': return teacherMenu;
      case 'admin': return adminMenu;
      case 'superadmin': return superadminMenu;
      default: return studentMenu;
    }
  };

  const menuItems = getMenu();

  const getPortalName = () => {
    switch (role) {
      case 'teacher': return 'Teacher Portal';
      case 'admin': return 'Principal Portal';
      case 'superadmin': return 'Global Admin';
      default: return 'Student Portal';
    }
  };

  const handleNavigation = (item) => {
    setMobileOpen(false); // Close mobile menu on navigation
    if (item.path === "/logout") {
      localStorage.clear();
      navigate("/login");
      return;
    }
    navigate(item.path);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className={`sidebar ${role}-sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-header">
        <div className="mobile-header-inner">
          <h2>{collapsed && !mobileOpen ? "🌍" : "🌍 EcoQuest"}</h2>
          <button className="mobile-toggle-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
        {!collapsed && <p className="portal-name">{getPortalName()}</p>}
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "→" : "←"}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${isActive(item.path) ? "active" : ""} ${item.path === "/logout" ? "logout-item" : ""}`}
            onClick={() => handleNavigation(item)}
            title={collapsed ? item.name : ""}
          >
            <span className="nav-icon">{item.icon}</span>
            {!collapsed && <span className="nav-label">{item.name}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;