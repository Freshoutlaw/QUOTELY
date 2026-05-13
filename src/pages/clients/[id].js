import { useRouter } from "next/router";
import Link from "next/link";

export default function ClientDetail() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">ServicePro</h2>
        <nav>
          <Link href="/clients">Clients</Link>
        </nav>
      </aside>

      <main className="main">
        <h1>Client #{id}</h1>

        <div className="card">
          <h3>Client Info</h3>
          <p>Name: John Doe</p>
          <p>Email: john@email.com</p>
          <p>Service: Website Build</p>
        </div>

        <div className="card" style={{ marginTop: 20 }}>
          <h3>Activity</h3>
          <p>• Quote sent</p>
          <p>• Follow-up scheduled</p>
        </div>
      </main>
    </div>
  );
}