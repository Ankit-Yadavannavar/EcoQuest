import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();
  const [adminName, setAdminName] = useState("");
  const [userRole, setUserRole] = useState("superadmin");
  const [settings, setSettings] = useState({
    platformName: "EcoQuest",
    allowRegistrations: true,
    welcomeEmails: true,
    weeklyReports: true,
    passwordMinLength: 8,
    sessionTimeout: 30,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const user = await res.json();
      if (res.ok) {
        setAdminName(user.data.name);
        setUserRole(user.data.role);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    // In real app, save to backend
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="admin-dashboard-container">
      <Sidebar role={userRole} />
      
      <div className="admin-main-content">
        <Navbar role={userRole} userName={adminName} />
        
        <div className="admin-content">
          <div className="settings-container">
            <div className="settings-header">
              <div>
                <h1>⚙️ Settings</h1>
                <p>{userRole === 'superadmin' ? 'Configure platform-wide preferences' : 'Configure your school preferences'}</p>
              </div>
            </div>

      {saved && (
        <div className="save-toast">✅ Settings saved successfully!</div>
      )}

      {/* Platform - Superadmin only */}
      {userRole === 'superadmin' && (
      <div className="settings-section">
        <div className="section-icon">🏫</div>
        <h3>Platform Settings</h3>
        <div className="setting-row">
          <div className="setting-info">
            <label>Platform Name</label>
            <p>The display name of your EcoQuest instance</p>
          </div>
          <input
            type="text"
            name="platformName"
            value={settings.platformName}
            onChange={handleChange}
            className="setting-input"
          />
        </div>
        <div className="setting-row">
          <div className="setting-info">
            <label>Allow New Registrations</label>
            <p>Allow students and teachers to create accounts</p>
          </div>
          <button
            className={`toggle-switch ${settings.allowRegistrations ? "on" : "off"}`}
            onClick={() => handleToggle("allowRegistrations")}
          >
            <span className="toggle-knob" />
          </button>
        </div>
      </div>
      )}

      {/* Notifications */}
      <div className="settings-section">
        <div className="section-icon">🔔</div>
        <h3>Email Notifications</h3>
        <div className="setting-row">
          <div className="setting-info">
            <label>Welcome Emails</label>
            <p>Send welcome emails to new users on registration</p>
          </div>
          <button
            className={`toggle-switch ${settings.welcomeEmails ? "on" : "off"}`}
            onClick={() => handleToggle("welcomeEmails")}
          >
            <span className="toggle-knob" />
          </button>
        </div>
        <div className="setting-row">
          <div className="setting-info">
            <label>Weekly Reports</label>
            <p>Send weekly activity reports to teachers</p>
          </div>
          <button
            className={`toggle-switch ${settings.weeklyReports ? "on" : "off"}`}
            onClick={() => handleToggle("weeklyReports")}
          >
            <span className="toggle-knob" />
          </button>
        </div>
      </div>

      {/* Security - Superadmin only */}
      {userRole === 'superadmin' && (
      <div className="settings-section">
        <div className="section-icon">🔒</div>
        <h3>Security</h3>
        <div className="setting-row">
          <div className="setting-info">
            <label>Minimum Password Length</label>
            <p>Minimum characters required for account passwords</p>
          </div>
          <input
            type="number"
            name="passwordMinLength"
            min="6"
            max="32"
            value={settings.passwordMinLength}
            onChange={handleChange}
            className="setting-input setting-input-sm"
          />
        </div>
        <div className="setting-row">
          <div className="setting-info">
            <label>Session Timeout (minutes)</label>
            <p>Automatically log out users after inactivity</p>
          </div>
          <input
            type="number"
            name="sessionTimeout"
            min="5"
            max="120"
            value={settings.sessionTimeout}
            onChange={handleChange}
            className="setting-input setting-input-sm"
          />
        </div>
      </div>
      )}

      <button className="save-settings-btn" onClick={handleSave}>
        💾 Save Changes
      </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;