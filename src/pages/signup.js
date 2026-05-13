import { useState, useContext } from "react";
import Link from "next/link";
import { ThemeContext } from "./_app";

export default function Signup() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    if (name === "fullName") {
      if (!value.trim()) {
        newErrors.fullName = "Full name is required";
      } else if (value.trim().length < 2) {
        newErrors.fullName = "Name must be at least 2 characters";
      } else {
        delete newErrors.fullName;
      }
    }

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
      } else if (value.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      } else {
        delete newErrors.password;
      }
    }

    if (name === "confirmPassword") {
      if (!value) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (value !== formData.password) {
        newErrors.confirmPassword = "Passwords do not match";
      } else {
        delete newErrors.confirmPassword;
      }
    }

    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    if (touched[name]) {
      validateField(name, type === "checkbox" ? checked : value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms and conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSignupSuccess(true);
      
      setTimeout(() => {
        console.log("Account created:", formData);
      }, 1500);
    } catch (error) {
      setErrors({ submit: "Signup failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    { icon: "🚀", title: "Quick Setup", desc: "Activate in minutes, not days" },
    { icon: "🔐", title: "Enterprise Security", desc: "Bank-grade encryption & compliance" },
    { icon: "💪", title: "Powerful Tools", desc: "Everything you need to grow" },
    { icon: "🤝", title: "Expert Support", desc: "24/7 dedicated support team" },
    { icon: "📈", title: "Scale With You", desc: "From startup to enterprise" },
    { icon: "✅", title: "No Credit Card", desc: "Try free, upgrade anytime" },
  ];

  const steps = [
    { number: "1", title: "Create Account", desc: "Sign up in 60 seconds" },
    { number: "2", title: "Verify Email", desc: "Confirm your identity" },
    { number: "3", title: "Set Up Profile", desc: "Tell us about your business" },
    { number: "4", title: "Start Earning", desc: "Begin managing quotes" },
  ];

  return (
    <div className="signup-page">
      {/* ANIMATED BACKGROUND */}
      <div className="signup-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* HEADER */}
      <header className="signup-header">
        <Link href="/" className="signup-logo">✨ ServicePro</Link>
        <button onClick={toggleTheme} className="theme-btn">
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      <div className="signup-wrapper">
        {/* LEFT PANEL - FEATURES */}
        <div className="signup-left">
          <div className="left-content">
            <h2>Join 500+ Services</h2>
            <p>Start your free account and see why service professionals everywhere trust ServicePro</p>
            
            <div className="features-list">
              {features.map((f, i) => (
                <div key={i} className="feature-item">
                  <span className="feature-icon">{f.icon}</span>
                  <div>
                    <div className="feature-title">{f.title}</div>
                    <div className="feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - FORM */}
        <div className="signup-right">
          <div className="signup-box">
            {signupSuccess ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h2>Account created!</h2>
                <p>Welcome to ServicePro. Redirecting you now...</p>
              </div>
            ) : (
              <>
                <div className="signup-head">
                  <h1>Create Account</h1>
                  <p>Join thousands of service professionals</p>
                </div>

                <form onSubmit={handleSubmit} className="signup-form">
                  <div className={`form-field ${touched.fullName && !errors.fullName ? "valid" : ""} ${errors.fullName && touched.fullName ? "error" : ""}`}>
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      placeholder="John Smith"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isLoading}
                      autoComplete="name"
                    />
                    {errors.fullName && touched.fullName && <span className="error-text">{errors.fullName}</span>}
                    {touched.fullName && !errors.fullName && formData.fullName && <span className="valid-icon">✓</span>}
                  </div>

                  <div className={`form-field ${touched.email && !errors.email ? "valid" : ""} ${errors.email && touched.email ? "error" : ""}`}>
                    <label htmlFor="email">Email Address</label>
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
                    <label htmlFor="password">Password</label>
                    <div className="password-input">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Min 8 characters"
                        value={formData.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isLoading}
                        autoComplete="new-password"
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

                  <div className={`form-field ${errors.confirmPassword && touched.confirmPassword ? "error" : ""}`}>
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <div className="password-input">
                      <input
                        id="confirmPassword"
                        type={showConfirm ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Re-enter password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isLoading}
                        autoComplete="new-password"
                      />
                      <button
                        type="button"
                        className="show-password"
                        onClick={() => setShowConfirm(!showConfirm)}
                        tabIndex="-1"
                      >
                        {showConfirm ? "👁️" : "👁️‍🗨️"}
                      </button>
                    </div>
                    {errors.confirmPassword && touched.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                  </div>

                  <div className="checkbox-field">
                    <input
                      id="agreeTerms"
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      disabled={isLoading}
                    />
                    <label htmlFor="agreeTerms">
                      I agree to the <Link href="/terms" className="terms-link">Terms & Conditions</Link> and <Link href="/privacy" className="terms-link">Privacy Policy</Link>
                    </label>
                  </div>
                  {errors.agreeTerms && <span className="error-text">{errors.agreeTerms}</span>}

                  <button type="submit" className="signup-submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <span className="spinner"></span>
                        Creating account...
                      </>
                    ) : (
                      "Create Free Account"
                    )}
                  </button>
                </form>

                <div className="signup-footer">
                  <p>Already have an account? <Link href="/login">Sign in</Link></p>
                  <div className="security-badge">🔒 Your data is encrypted and secure</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}