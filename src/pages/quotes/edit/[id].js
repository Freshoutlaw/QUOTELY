import { useRouter } from "next/router";
import { useState, useEffect } from "react";

export default function EditQuote() {
  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState({
    client: "",
    description: "",
    amount: "",
    status: "Pending",
  });

  useEffect(() => {
    if (id) {
      // fake fetch
      setForm({
        client: "John Doe",
        description: "Website Design",
        amount: 1200,
        status: "Pending",
      });
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated:", form);
    router.push(`/quotes/${id}`);
  };

  return (
    <div className="page">
      <h1>✏️ Edit Quote #{id}</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          value={form.client}
          onChange={(e) => setForm({ ...form, client: e.target.value })}
        />

        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>

        <button className="btn-primary">Save Changes</button>
      </form>
    </div>
  );
}