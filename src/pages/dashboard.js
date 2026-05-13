// Main dashboard
// pages/dashboard.js
import { useContext } from "react";
import Link from "next/link";
import { ThemeContext } from "./_app";

export default function Dashboard() {
  const { toggleTheme } = useContext(ThemeContext);

  const stats = [
    { title: "New Leads", value: 24 },
    { title: "Quotes Sent", value: 18 },
    { title: "Pending Payments", value: "$4,200" },
    { title: "Follow-ups", value: 7 },
  ];

  const leads = [
    { name: "John Doe", service: "Website Build", status: "New" },
    { name: "Sarah Lee", service: "Logo Design", status: "Quote Sent" },
    { name: "Mike Ross", service: "SEO Setup", status: "Follow-up" },
  ];

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">ServicePro</h2>

        <nav>
          <Link href="/dashboard" className="active">Dashboard</Link>
          <Link href="/clients">Leads</Link>
          <Link href="/quotes">Quotes</Link>
          <Link href="/invoices">Invoices</Link>
          <Link href="/clients">Clients</Link>
          <Link href="/settings">Settings</Link>
        </nav>

        <button onClick={toggleTheme} className="toggle-btn">
          Toggle Theme
        </button>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <h1>Dashboard</h1>
          <button className="btn-primary">+ New Lead</button>
        </header>

        {/* STATS */}
        <section className="stats">
          {stats.map((s, i) => (
            <div key={i} className="card stat-card">
              <p>{s.title}</p>
              <h2>{s.value}</h2>
            </div>
          ))}
        </section>

        {/* LEADS TABLE */}
        <section className="table card">
          <h3>Recent Leads</h3>

          <div className="table-head">
            <span>Name</span>
            <span>Service</span>
            <span>Status</span>
          </div>

          {leads.map((lead, i) => (
            <div key={i} className="table-row">
              <span>{lead.name}</span>
              <span>{lead.service}</span>
              <span className={`status ${lead.status.toLowerCase()}`}>
                {lead.status}
              </span>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}