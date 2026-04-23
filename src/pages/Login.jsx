import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import "./Login.css";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1); // Registration steps: 1=role, 2=grade, 3=school, 4=details
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    grade: "",
    section: "",
    school: "",
    subject: ""
  });
  const [schools, setSchools] = useState([]);
  const [loadingSchools, setLoadingSchools] = useState(false);
  const [searchSchool, setSearchSchool] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch schools based on grade
  const fetchSchools = useCallback(async (grade) => {
    setLoadingSchools(true);
    try {
      let url = `${API_BASE_URL}/api/schools`;
      if (grade) {
        const g = parseInt(grade);
        const type = (g === 11 || g === 12) ? 'college' : 'school';
        url = `${API_BASE_URL}/api/schools?type=${type}`;
      }

      const response = await fetch(url);
      const data = await response.json();
      if (response.ok) {
        setSchools(data.data || data || []);
      } else {
        setSchools([]);
      }
    } catch (err) {
      setSchools([]);
    } finally {
      setLoadingSchools(false);
    }
  }, []);

  // Fetch schools when reaching step 3
  useEffect(() => {
    if (!isLogin && step === 3) {
      fetchSchools(formData.grade);
    }
  }, [step, isLogin, formData.grade, fetchSchools]);

  const toggleMode = (loginMode) => {
    setIsLogin(loginMode);
    setStep(1);
    setError('');
    setSuccess('');
    setFormData({ name: "", email: "", password: "", role: "", grade: "", section: "", school: "", subject: "" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const selectRole = (role) => {
    setFormData(prev => ({ ...prev, role }));
    if (role === 'admin') {
      // Admin skips grade, goes to school
      setStep(3);
      fetchSchools('');
    } else if (role === 'teacher') {
      setStep(3);
      fetchSchools('');
    } else {
      setStep(2);
    }
  };

  const selectGrade = (grade) => {
    setFormData(prev => ({ ...prev, grade }));
    setStep(3);
  };

  const selectSchool = (schoolId) => {
    setFormData(prev => ({ ...prev, school: schoolId }));
    setStep(4);
  };

  const goBack = () => {
    if (step === 4) setStep(3);
    else if (step === 3) {
      if (formData.role === 'student') setStep(2);
      else setStep(1);
    }
    else if (step === 2) setStep(1);
  };

  const filteredSchools = searchSchool
    ? schools.filter(s => s.name.toLowerCase().includes(searchSchool.toLowerCase()) ||
        s.address?.district?.toLowerCase().includes(searchSchool.toLowerCase()))
    : schools;

  const getInstitutionLabel = () => {
    if (formData.role === 'student') {
      const g = parseInt(formData.grade);
      return (g === 11 || g === 12) ? 'College' : 'School';
    }
    return 'School / College';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (isLogin) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, password: formData.password })
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('role', data.data.role);
          localStorage.setItem('userId', data.data._id);
          localStorage.setItem('userName', data.data.name);
          if (data.data.grade) localStorage.setItem('grade', data.data.grade);
          if (data.data.school) localStorage.setItem('schoolId', data.data.school);

          switch (data.data.role) {
            case 'student': navigate('/student-home'); break;
            case 'teacher': navigate('/teacher'); break;
            case 'admin': navigate('/admin'); break;
            case 'superadmin': navigate('/admin'); break;
            default: navigate('/student-home');
          }
        } else if (response.status === 403) {
          if (data.message?.includes('pending')) {
            setError('⏳ Your account is pending approval.');
          } else if (data.message?.includes('rejected')) {
            setError(`❌ Registration rejected. ${data.reason ? 'Reason: ' + data.reason : ''}`);
          } else {
            setError(data.message);
          }
        } else {
          setError(data.message || 'Invalid email or password');
        }
      } catch (err) {
        setError('Unable to connect to server. Please check if it is running.');
      }
    } else {
      // Registration
      try {
        const registerData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          school: formData.school
        };

        if (formData.role === 'student') {
          registerData.grade = parseInt(formData.grade);
          if (formData.section) registerData.section = formData.section;
        }
        if (formData.role === 'teacher') {
          registerData.subject = formData.subject;
        }

        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(registerData)
        });

        const data = await response.json();

        if (response.ok) {
          setSuccess(data.message || '✅ Registration successful! Your account is pending approval.');
          setTimeout(() => {
            setIsLogin(true);
            setStep(1);
            setFormData({ name: "", email: "", password: "", role: "", grade: "", section: "", school: "", subject: "" });
          }, 2000);
        } else {
          setError(data.message || 'Registration failed');
        }
      } catch (err) {
        setError('Unable to connect to server. Please check if it is running.');
      }
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      {/* Floating eco particles */}
      <div className="eco-particles">
        <span className="particle p1">🍃</span>
        <span className="particle p2">🌿</span>
        <span className="particle p3">🌱</span>
        <span className="particle p4">🍂</span>
      </div>

      <div className={`login-card ${!isLogin ? 'register-mode' : ''}`}>
        <div className="login-header">
          <div className="logo-icon">🌍</div>
          <h1>EcoQuest</h1>
          <p>Learn, Play, Save the Planet</p>
        </div>

        <div className="toggle-buttons">
          <button className={isLogin ? "active" : ""} onClick={() => toggleMode(true)}>Login</button>
          <button className={!isLogin ? "active" : ""} onClick={() => toggleMode(false)}>Register</button>
        </div>

        {error && <div className="message error-message">{error}</div>}
        {success && <div className="message success-message">{success}</div>}

        {/* ─── LOGIN FORM ─── */}
        {isLogin && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input type="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleInputChange} required />
            </div>
            <button type="button" className="forgot-link">Forgot password?</button>
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? <span className="loading-spinner">⟳</span> : "Login →"}
            </button>
          </form>
        )}

        {/* ─── REGISTRATION WIZARD ─── */}
        {!isLogin && (
          <div className="reg-wizard">
            {/* Step indicator */}
            <div className="step-indicator">
              {[1,2,3,4].map(s => (
                <div key={s} className={`step-dot ${step >= s ? 'active' : ''} ${step === s ? 'current' : ''}`}>
                  {step > s ? '✓' : s}
                </div>
              ))}
            </div>

            {/* Step 1: Role Selection */}
            {step === 1 && (
              <div className="step-content fade-in">
                <h3 className="step-title">I am a...</h3>
                <div className="role-cards">
                  <div className="role-card" onClick={() => selectRole('student')}>
                    <span className="role-emoji">🎓</span>
                    <div className="role-card-text">
                      <h4>Student</h4>
                      <p>Play games, take quizzes, earn badges</p>
                    </div>
                  </div>
                  <div className="role-card" onClick={() => selectRole('teacher')}>
                    <span className="role-emoji">👨‍🏫</span>
                    <div className="role-card-text">
                      <h4>Teacher</h4>
                      <p>Create quizzes, track student progress</p>
                    </div>
                  </div>
                  <div className="role-card" onClick={() => selectRole('admin')}>
                    <span className="role-emoji">🏫</span>
                    <div className="role-card-text">
                      <h4>Principal</h4>
                      <p>Manage school, approve users, assign teachers</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Grade Selection (students only) */}
            {step === 2 && formData.role === 'student' && (
              <div className="step-content fade-in">
                <button className="back-step-btn" onClick={goBack}>← Back</button>
                <h3 className="step-title">Select Your Grade</h3>
                <div className="grade-section">
                  <h4 className="grade-category">🏫 School</h4>
                  <div className="grade-grid">
                    {[5,6,7,8,9,10].map(g => (
                      <button key={g} className="grade-btn" onClick={() => selectGrade(g.toString())}>
                        <span className="grade-num">{g}</span>
                        <span className="grade-label">Grade {g}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grade-section">
                  <h4 className="grade-category">🎓 College (PUC)</h4>
                  <div className="grade-grid">
                    {[11,12].map(g => (
                      <button key={g} className="grade-btn puc" onClick={() => selectGrade(g.toString())}>
                        <span className="grade-num">{g}</span>
                        <span className="grade-label">{g === 11 ? 'PUC 1' : 'PUC 2'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: School/College Selection */}
            {step === 3 && (
              <div className="step-content fade-in">
                <button className="back-step-btn" onClick={goBack}>← Back</button>
                <h3 className="step-title">Select Your {getInstitutionLabel()}</h3>
                <input
                  type="text"
                  className="school-search"
                  placeholder={`🔍 Search ${getInstitutionLabel().toLowerCase()} by name or district...`}
                  value={searchSchool}
                  onChange={(e) => setSearchSchool(e.target.value)}
                />
                {loadingSchools ? (
                  <p className="loading-text">⏳ Loading institutions...</p>
                ) : filteredSchools.length === 0 ? (
                  <p className="loading-text">No institutions found. Make sure backend is running.</p>
                ) : (
                  <div className="school-list">
                    {filteredSchools.map(school => (
                      <div key={school._id} className="school-item" onClick={() => selectSchool(school._id)}>
                        <span className="school-type-icon">{school.type === 'college' ? '🎓' : '🏫'}</span>
                        <div className="school-details">
                          <span className="school-name">{school.name}</span>
                          <span className="school-district">📍 {school.address?.district}</span>
                        </div>
                        <span className="school-arrow">→</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Personal Details */}
            {step === 4 && (
              <div className="step-content fade-in">
                <button className="back-step-btn" onClick={goBack}>← Back</button>
                <h3 className="step-title">Your Details</h3>
                <div className="selected-summary">
                  <span>{formData.role === 'student' ? '🎓' : formData.role === 'teacher' ? '👨‍🏫' : '🏫'} {formData.role}</span>
                  {formData.grade && <span>• Grade {formData.grade}</span>}
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Password</label>
                    <input type="password" name="password" placeholder="Create a password" value={formData.password} onChange={handleInputChange} required minLength={4} />
                  </div>

                  {formData.role === 'student' && (
                    <div className="form-group">
                      <label className="form-label">Section (Optional)</label>
                      <select name="section" value={formData.section} onChange={handleInputChange}>
                        <option value="">No Section</option>
                        <option value="A">Section A</option>
                        <option value="B">Section B</option>
                        <option value="C">Section C</option>
                        <option value="D">Section D</option>
                      </select>
                    </div>
                  )}

                  {formData.role === 'teacher' && (
                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <input type="text" name="subject" placeholder="e.g. Environmental Science" value={formData.subject} onChange={handleInputChange} />
                    </div>
                  )}

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? <span className="loading-spinner">⟳</span> : "Create Account →"}
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;