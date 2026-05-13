import Link from "next/link";

export default function Clients() {
  const clients = [
    { id: 1, name: "John Doe", service: "Website", status: "Active" },
    { id: 2, name: "Sarah Lee", service: "Branding", status: "Pending" },
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">ServicePro</h2>
        <nav>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/clients" className="active">Clients</Link>
        </nav>
      </aside>

      <main className="main">
        <div className="topbar">
          <h1>Clients</h1>
          <Link href="/clients/new" className="btn-primary">+ New Client</Link>
        </div>

        <div className="table card">
          <div className="table-head">
            <span>Name</span>
            <span>Service</span>
            <span>Status</span>
          </div>

          {clients.map((c) => (
            <Link key={c.id} href={`/clients/${c.id}`} className="table-row">
              <span>{c.name}</span>
              <span>{c.service}</span>
              <span>{c.status}</span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}