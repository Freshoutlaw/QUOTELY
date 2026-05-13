import { useState, useContext } from "react";
import Link from "next/link";
import { ThemeContext } from "./_app";

export default function Login() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [formData, setFormData] = useState({ email: "", password: "", rememberMe: false });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    // Real-time validation
    if (touched[name]) {
      validateField(name, type === "checkbox" ? checked : value);
    }
  };

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    if (name === "email") {
      if (!value.trim()) {
        newErrors.email = "Email is required";
      } else if (!validateEmail(value)) {
        newErrors.email = "Please enter a valid email address";
      } else {
        delete newErrors.email;
      }
    }

    if (name === "password") {
      if (!value) {
        newErrors.password = "Password is required";
      } else if (value.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      } else {
        delete newErrors.password;
      }
    }

    setErrors(newErrors);
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Simulate API call with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setLoginSuccess(true);
      
      // Simulate redirect after success
      setTimeout(() => {
        console.log("Redirecting to dashboard...", formData);
      }, 1500);
    } catch (error) {
      setErrors({ submit: "Login failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    { icon: "⚡", title: "Instant Setup", desc: "Get started in 60 seconds" },
    { icon: "🔐", title: "Bank-Level Security", desc: "SSL encrypted & SOC 2 certified" },
    { icon: "📊", title: "Real-time Analytics", desc: "Track every lead and quote" },
    { icon: "💰", title: "Get Paid Faster", desc: "Automatic payment reminders" },
    { icon: "🤖", title: "AI-Powered", desc: "Smart quote suggestions" },
    { icon: "🎯", title: "100% Uptime SLA", desc: "Always available, always fast" },
  ];

  const stats = [
    { number: "500+", label: "Active Services" },
    { number: "$40M+", label: "Payments Processed" },
    { number: "98%", label: "Customer Satisfaction" },
  ];

  return (
    <div className="login-page">
      {/* ANIMATED BACKGROUND */}
      <div className="login-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* HEADER */}
      <header className="login-header">
        <Link href="/" className="login-logo">✨ ServicePro</Link>
        <button onClick={toggleTheme} className="theme-btn">
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      <div className="login-wrapper">
        {/* LEFT PANEL */}
        <div className="login-left">
          <div className="left-content">
            <h2>Welcome Back!</h2>
            <p>Sign in to manage your service business</p>
            
            <div className="benefits-list">
              {benefits.map((b, i) => (
                <div key={i} className="benefit-item">
                  <span className="benefit-icon">{b.icon}</span>
                  <div>
                    <div className="benefit-title">{b.title}</div>
                    <div className="benefit-desc">{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="stats-grid">
              <div className="stat">
                <div className="stat-num">500+</div>
                <div className="stat-label">Users</div>
              </div>
              <div className="stat">
                <div className="stat-num">$40M+</div>
                <div className="stat-label">Payments</div>
              </div>
              <div className="stat">
                <div className="stat-num">98%</div>
                <div className="stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="login-right">
          <div className="login-box">
            {loginSuccess ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h2>Welcome back!</h2>
                <p>Signing you in...</p>
              </div>
            ) : (
              <>
                <div className="login-head">
                  <h1>Sign In</h1>
                  <p>Access your dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                  <div className={`form-field ${touched.email && !errors.email ? "valid" : ""} ${errors.email && touched.email ? "error" : ""}`}>
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isLoading}
                      autoComplete="email"
                    />
                    {errors.email && touched.email && <span className="error-text">{errors.email}</span>}
                    {touched.email && !errors.email && formData.email && <span className="valid-icon">✓</span>}
                  </div>

                  <div className={`form-field ${errors.password && touched.password ? "error" : ""}`}>
                    <div className="label-row">
                      <label htmlFor="password">Password</label>
                      <Link href="/forgotpassword" className="forgot-link">Forgot?</Link>
                    </div>
                    <div className="password-input">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isLoading}
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        className="show-password"
                        onClick={() => setShowPassword(!showPassword)}
                        tabIndex="-1"
                      >
                        {showPassword ? "👁️" : "👁️‍🗨️"}
                      </button>
                    </div>
                    {errors.password && touched.password && <span className="error-text">{errors.password}</span>}
                  </div>

                  <div className="checkbox-field">
                    <input
                      id="remember"
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      disabled={isLoading}
                    />
                    <label htmlFor="remember">Keep me signed in for 30 days</label>
                  </div>

                  <button type="submit" className="login-submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <span className="spinner"></span>
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </button>

                  <div className="divider">or continue with</div>

                  <div className="social-buttons">
                    <button type="button" className="social-btn" disabled={isLoading}>Google</button>
                    <button type="button" className="social-btn" disabled={isLoading}>Microsoft</button>
                    <button type="button" className="social-btn" disabled={isLoading}>Apple</button>
                  </div>
                </form>

                <div className="login-footer">
                  <p>Don't have an account? <Link href="/signup">Create one</Link></p>
                  <div className="security-badge">🔒 Enterprise Security</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}