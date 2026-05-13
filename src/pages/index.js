import Link from "next/link";
import { useContext, useState } from "react";
import { ThemeContext } from "./_app";

export default function Home() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const features = [
    { icon: "👥", title: "Lead Management", desc: "Capture and organize every lead in one smart dashboard" },
    { icon: "📋", title: "Instant Quotes", desc: "Create professional quotes in seconds, not hours" },
    { icon: "🔔", title: "Smart Reminders", desc: "Never miss a follow-up with automated reminders" },
    { icon: "💳", title: "Get Paid Faster", desc: "Accept payments instantly with Paystack integration" },
    { icon: "📊", title: "Track Everything", desc: "Monitor quotes, clients, and revenue in real-time" },
    { icon: "🤖", title: "Mini CRM", desc: "Manage all client relationships effortlessly" },
  ];

  const testimonials = [
    { name: "Sarah Johnson", role: "Plumbing Contractor", text: "ServicePro saved me 10 hours a week. I can focus on what actually makes money.", avatar: "👩‍💼" },
    { name: "Mike Chen", role: "Electrician", text: "Getting paid on time used to be a nightmare. Now it's automatic. Game changer.", avatar: "👨‍💼" },
    { name: "Lisa Rodriguez", role: "HVAC Owner", text: "The quote templates alone are worth it. But the follow-up automation? That's the real win.", avatar: "👩‍💼" },
  ];

  const faqs = [
    { q: "How long does setup take?", a: "Less than 5 minutes. Connect your details, invite your team, and you're ready to go." },
    { q: "Can I try it free?", a: "Yes! Start with our free plan instantly. Upgrade anytime if you need more features." },
    { q: "Will my client data import?", a: "Absolutely. We support CSV imports so you don't lose any existing client information." },
    { q: "Is there a contract?", a: "Nope. Cancel anytime, no questions asked. We'd rather you stay because you love us." },
  ];

  return (
    <div className="landing-page">
      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <h1 className="logo">✨ ServicePro</h1>
            <span className="tagline">Built for service businesses</span>
          </div>
          <div className="nav-actions">
            <button onClick={toggleTheme} className="theme-toggle">
              {darkMode ? "☀️" : "🌙"}
            </button>
            <Link href="/login" className="nav-link">Sign In</Link>
            <Link href="/signup" className="btn-cta">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🚀 Run smarter, grow faster</div>
          <h1 className="hero-title">Your Service Business Deserves Better</h1>
          <p className="hero-subtitle">
            Stop juggling spreadsheets and missed follow-ups. ServicePro handles leads, quotes, 
            payments, and reminders so you can focus on delivering great work.
          </p>
          <div className="hero-cta">
            <Link href="/signup" className="btn-primary btn-lg">
              Start Free Today
            </Link>
            <Link href="/dashboard" className="btn-secondary btn-lg">
              See It In Action
            </Link>
          </div>
          <p className="hero-footnote">14-day free trial. No credit card required. Cancel anytime.</p>
        </div>
        <div className="hero-visual">
          <div className="hero-decoration">
            <div className="floating-box">📊</div>
            <div className="floating-box">💬</div>
            <div className="floating-box">✅</div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="social-proof">
        <p>Trusted by 500+ service businesses</p>
        <div className="proof-stats">
          <div className="stat"><strong>2.5M+</strong> quotes sent</div>
          <div className="stat"><strong>$40M+</strong> payments processed</div>
          <div className="stat"><strong>98%</strong> client satisfaction</div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="features-section">
        <div className="section-header">
          <h2>Everything you need to win more deals</h2>
          <p>Six powerful tools that work together seamlessly</p>
        </div>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works">
        <div className="section-header">
          <h2>Simple 4-step process</h2>
          <p>Get from zero to revenue-generating in minutes</p>
        </div>
        <div className="steps-grid">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Import Your Clients</h3>
            <p>Bring in your existing client list or start fresh. Either way, you're set up in seconds.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Create & Send Quotes</h3>
            <p>Use templates to generate professional quotes instantly. Clients receive them by email.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Track & Follow Up</h3>
            <p>Automatic reminders keep you on top of every quote. Never lose track of pending work again.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Get Paid Faster</h3>
            <p>Clients click to accept and pay. Money lands directly in your account via Paystack.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <div className="section-header">
          <h2>Real stories from real users</h2>
          <p>See how service pros are saving time and making more money</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="avatar">{t.avatar}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="pricing-preview">
        <div className="section-header">
          <h2>Simple, transparent pricing</h2>
          <p>Pick the plan that fits your business</p>
        </div>
        <div className="pricing-cards">
          <div className="price-card">
            <h3>Starter</h3>
            <div className="price"><span>$0</span>/month</div>
            <p className="price-desc">Perfect to get started</p>
            <ul className="features-list">
              <li>✅ 10 clients</li>
              <li>✅ Unlimited quotes</li>
              <li>✅ Basic reminders</li>
              <li>❌ Payments</li>
            </ul>
            <Link href="/signup" className="btn-outline">Get Started</Link>
          </div>
          <div className="price-card featured">
            <div className="badge">Most Popular</div>
            <h3>Professional</h3>
            <div className="price"><span>$30</span>/month</div>
            <p className="price-desc">For growing teams</p>
            <ul className="features-list">
              <li>✅ Unlimited clients</li>
              <li>✅ All quote features</li>
              <li>✅ Smart reminders</li>
              <li>✅ Paystack payments</li>
            </ul>
            <Link href="/signup" className="btn-primary">Upgrade Now</Link>
          </div>
          <div className="price-card">
            <h3>Enterprise</h3>
            <div className="price"><span>Custom</span></div>
            <p className="price-desc">For large operations</p>
            <ul className="features-list">
              <li>✅ Everything in Pro</li>
              <li>✅ Team management</li>
              <li>✅ API access</li>
              <li>✅ Dedicated support</li>
            </ul>
            <Link href="/signup" className="btn-outline">Talk to sales</Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section">
        <div className="section-header">
          <h2>Questions answered</h2>
          <p>Everything you need to know</p>
        </div>
        <div className="faq-container">
          {faqs.map((item, i) => (
            <div key={i} className="faq-item">
              <button 
                className="faq-question"
                onClick={() => setExpandedFAQ(expandedFAQ === i ? null : i)}
              >
                <span>{item.q}</span>
                <span className={`faq-toggle ${expandedFAQ === i ? 'open' : ''}`}>▼</span>
              </button>
              {expandedFAQ === i && <div className="faq-answer">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <h2>Ready to transform your business?</h2>
        <p>Join hundreds of service pros who've already switched. Stop losing money to bad processes.</p>
        <Link href="/signup" className="btn-primary btn-lg">
          Start Your Free Trial Now
        </Link>
        <p className="tiny-text">14 days free. No credit card. Upgrade anytime.</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-col">
            <h4>ServicePro</h4>
            <p>Built for service businesses that want to win.</p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <Link href="#features">Features</Link>
            <Link href="#pricing">Pricing</Link>
            <Link href="#faq">FAQ</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 ServicePro. All rights reserved.</p>
          <div className="social-links">
            <a href="#twitter">𝕏</a>
            <a href="#linkedin">in</a>
            <a href="#facebook">f</a>
          </div>
        </div>
      </footer>
    </div>
  );
}