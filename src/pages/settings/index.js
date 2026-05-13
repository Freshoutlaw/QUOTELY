import { useContext, useState } from "react";
import Link from "next/link";
import { ThemeContext } from "../_app";


export default function Settings() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const [activeTab, setActiveTab] = useState("profile");
  const [saveStatus, setSaveStatus] = useState(null);

  const [profile, setProfile] = useState({
    name: "John Smith",
    email: "john@example.com",
    phone: "+1 (555) 000-0000",
    avatar: "👨‍💼",
  });

  const [business, setBusiness] = useState({
    name: "Smith Services Inc.",
    address: "123 Business St, City, State 12345",
    phone: "+1 (555) 123-4567",
    website: "www.smithservices.com",
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsAlerts: false,
    leadAlerts: true,
    quoteReminders: true,
    paymentUpdates: true,
  });

  const [payments, setPayments] = useState({
    bankName: "First National Bank",
    accountNumber: "****4567",
    accountType: "Business Checking",
  });

  const [security, setSecurity] = useState({
    twoFactorEnabled: true,
    lastPasswordChange: "March 15, 2024",
  });

  const handleSave = (section) => {
    setSaveStatus(section);
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const tabs = [
    { id: "profile", label: "👤 Profile", icon: "👤" },
    { id: "business", label: "🏢 Business", icon: "🏢" },
    { id: "notifications", label: "🔔 Notifications", icon: "🔔" },
    { id: "payments", label: "💳 Payments", icon: "💳" },
    { id: "security", label: "🔒 Security", icon: "🔒" },
    { id: "appearance", label: "🎨 Appearance", icon: "🎨" },
  ];

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">ServicePro</h2>
        <nav>
          <Link href="/dashboard">📊 Dashboard</Link>
          <Link href="/clients">👥 Leads</Link>
          <Link href="/quotes">📄 Quotes</Link>
          <Link href="/settings" className="active">⚙️ Settings</Link>
        </nav>
        <button onClick={toggleTheme} className="toggle-btn">
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </aside>

      {/* MAIN */}
      <main className="main">
        {/* TOPBAR */}
        <header className="topbar settings-topbar">
          <div>
            <h1>⚙️ Settings</h1>
            <p className="topbar-subtitle">Manage your account preferences</p>
          </div>
          <button onClick={toggleTheme} className="btn-secondary">
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </header>

        {/* TABS NAVIGATION */}
        <nav className="settings-tabs-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
              title={tab.label}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-text">{tab.label.split(" ")[1]}</span>
            </button>
          ))}
        </nav>

        {/* CONTENT SECTION */}
        <div className="settings-content">
          
          {/* PROFILE SECTION */}
          {activeTab === "profile" && (
            <div className="settings-card animated-in">
              <div className="card-header">
                <div className="header-content">
                  <h2>👤 Profile Settings</h2>
                  <p>Update your personal information</p>
                </div>
                <div className="avatar-circle">{profile.avatar}</div>
              </div>

              <form className="settings-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Smith"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    className="form-input"
                  />
                  <span className="field-hint">Your display name across the platform</span>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    className="form-input"
                  />
                  <span className="field-hint">Used for login and notifications</span>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={profile.phone}
                    onChange={(e) =>
                      setProfile({ ...profile, phone: e.target.value })
                    }
                    className="form-input"
                  />
                  <span className="field-hint">For verification and support contact</span>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleSave("profile")}
                  >
                    💾 Save Changes
                  </button>
                  {saveStatus === "profile" && (
                    <span className="save-confirm">✓ Saved successfully!</span>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* BUSINESS SECTION */}
          {activeTab === "business" && (
            <div className="settings-card animated-in">
              <div className="card-header">
                <div className="header-content">
                  <h2>🏢 Business Information</h2>
                  <p>Manage your business details</p>
                </div>
              </div>

              <form className="settings-form">
                <div className="form-group">
                  <label htmlFor="business-name">Business Name</label>
                  <input
                    id="business-name"
                    type="text"
                    placeholder="Smith Services Inc."
                    value={business.name}
                    onChange={(e) =>
                      setBusiness({ ...business, name: e.target.value })
                    }
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Business Address</label>
                  <input
                    id="address"
                    type="text"
                    placeholder="123 Business St, City, State 12345"
                    value={business.address}
                    onChange={(e) =>
                      setBusiness({ ...business, address: e.target.value })
                    }
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="biz-phone">Business Phone</label>
                  <input
                    id="biz-phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={business.phone}
                    onChange={(e) =>
                      setBusiness({ ...business, phone: e.target.value })
                    }
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="url"
                    placeholder="www.smithservices.com"
                    value={business.website}
                    onChange={(e) =>
                      setBusiness({ ...business, website: e.target.value })
                    }
                    className="form-input"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => handleSave("business")}
                  >
                    💾 Save Changes
                  </button>
                  {saveStatus === "business" && (
                    <span className="save-confirm">✓ Saved successfully!</span>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* NOTIFICATIONS SECTION */}
          {activeTab === "notifications" && (
            <div className="settings-card animated-in">
              <div className="card-header">
                <div className="header-content">
                  <h2>🔔 Notification Preferences</h2>
                  <p>Choose how you want to be notified</p>
                </div>
              </div>

              <div className="notification-grid">
                {Object.entries(notifications).map(([key, value]) => {
                  const labels = {
                    emailNotifications: { title: "📧 Email Notifications", desc: "Receive important updates via email" },
                    smsAlerts: { title: "📱 SMS Alerts", desc: "Get urgent alerts via text message" },
                    leadAlerts: { title: "👥 New Lead Alerts", desc: "Notify when new leads arrive" },
                    quoteReminders: { title: "📄 Quote Reminders", desc: "Remind you about pending quotes" },
                    paymentUpdates: { title: "💰 Payment Updates", desc: "Notify about payment transactions" },
                  };
                  const label = labels[key];

                  return (
                    <div key={key} className="notification-item">
                      <div className="notification-content">
                        <h4>{label.title}</h4>
                        <p>{label.desc}</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={() =>
                            setNotifications({
                              ...notifications,
                              [key]: !value,
                            })
                          }
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  );
                })}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => handleSave("notifications")}
                >
                  💾 Save Preferences
                </button>
                {saveStatus === "notifications" && (
                  <span className="save-confirm">✓ Saved successfully!</span>
                )}
              </div>
            </div>
          )}

          {/* PAYMENTS SECTION */}
          {activeTab === "payments" && (
            <div className="settings-card animated-in">
              <div className="card-header">
                <div className="header-content">
                  <h2>💳 Payment Methods</h2>
                  <p>Manage your banking and payment information</p>
                </div>
              </div>

              <div className="payment-card-display">
                <div className="bank-card">
                  <div className="card-top">
                    <span className="bank-icon">🏦</span>
                    <span className="card-type">{payments.accountType}</span>
                  </div>
                  <div className="card-number">
                    Bank Account • {payments.accountNumber}
                  </div>
                  <div className="card-info">
                    <span className="bank-name">{payments.bankName}</span>
                    <span className="verified-badge">✓ Verified</span>
                  </div>
                </div>
              </div>

              <form className="settings-form" style={{ marginTop: "30px" }}>
                <div className="form-group">
                  <label htmlFor="bank-name">Bank Name</label>
                  <input
                    id="bank-name"
                    type="text"
                    placeholder="First National Bank"
                    value={payments.bankName}
                    onChange={(e) =>
                      setPayments({ ...payments, bankName: e.target.value })
                    }
                    className="form-input"
                    disabled
                  />
                  <span className="field-hint">Contact support to change bank details</span>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-secondary">
                    🔄 Update Payment Method
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* SECURITY SECTION */}
          {activeTab === "security" && (
            <div className="settings-card animated-in">
              <div className="card-header">
                <div className="header-content">
                  <h2>🔒 Security Settings</h2>
                  <p>Keep your account safe and secure</p>
                </div>
              </div>

              <div className="security-items">
                <div className="security-item">
                  <div className="security-info">
                    <h4>🔐 Two-Factor Authentication</h4>
                    <p>{security.twoFactorEnabled ? "✓ Enabled" : "Disabled"}</p>
                  </div>
                  <button className="btn-secondary">
                    {security.twoFactorEnabled ? "Manage" : "Enable"}
                  </button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h4>🔑 Change Password</h4>
                    <p>Last changed: {security.lastPasswordChange}</p>
                  </div>
                  <button className="btn-secondary">Update</button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h4>📱 Active Sessions</h4>
                    <p>Currently 1 active session</p>
                  </div>
                  <button className="btn-secondary">Manage Sessions</button>
                </div>
              </div>

              <form className="settings-form" style={{ marginTop: "30px" }}>
                <div className="form-group">
                  <label htmlFor="new-password">New Password</label>
                  <input
                    id="new-password"
                    type="password"
                    placeholder="Enter new password"
                    className="form-input"
                  />
                  <span className="field-hint">Minimum 8 characters, include numbers and symbols</span>
                </div>

                <div className="form-group">
                  <label htmlFor="confirm-password">Confirm Password</label>
                  <input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm new password"
                    className="form-input"
                  />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-primary">
                    🔑 Update Password
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* APPEARANCE SECTION */}
          {activeTab === "appearance" && (
            <div className="settings-card animated-in">
              <div className="card-header">
                <div className="header-content">
                  <h2>🎨 Appearance</h2>
                  <p>Customize your interface theme</p>
                </div>
              </div>

              <div className="theme-selector">
                <div
                  className={`theme-option ${!darkMode ? "active" : ""}`}
                  onClick={!darkMode ? null : toggleTheme}
                  style={{ cursor: darkMode ? "pointer" : "default" }}
                >
                  <div className="theme-preview light-preview">☀️</div>
                  <h4>Light Mode</h4>
                  <p>Bright and clean interface</p>
                  {!darkMode && <div className="active-badge">✓ Current</div>}
                </div>

                <div
                  className={`theme-option ${darkMode ? "active" : ""}`}
                  onClick={darkMode ? null : toggleTheme}
                  style={{ cursor: !darkMode ? "pointer" : "default" }}
                >
                  <div className="theme-preview dark-preview">🌙</div>
                  <h4>Dark Mode</h4>
                  <p>Easy on the eyes</p>
                  {darkMode && <div className="active-badge">✓ Current</div>}
                </div>
              </div>

              <div className="appearance-info">
                <h4>💡 Pro Tip</h4>
                <p>Your theme preference is synced across all your devices.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}