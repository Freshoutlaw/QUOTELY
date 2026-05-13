import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function NewClient() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);

    // redirect after create
    router.push("/clients");
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">ServicePro</h2>
        <nav>
          <Link href="/clients">Clients</Link>
        </nav>
      </aside>

      <main className="main">
        <h1>New Client</h1>

        <div className="card">
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Client Name"
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Email"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              placeholder="Service"
              onChange={(e) =>
                setForm({ ...form, service: e.target.value })
              }
            />

            <button className="btn-primary">Create Client</button>
          </form>
        </div>
      </main>
    </div>
  );
}