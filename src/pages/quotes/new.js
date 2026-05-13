import { useState } from "react";
import { useRouter } from "next/router";

export default function NewQuote() {
  const router = useRouter();

  const [form, setForm] = useState({
    client: "",
    description: "",
    amount: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Quote:", form);
    router.push("/quotes");
  };

  return (
    <div className="page">
      <h1>➕ Create Quote</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Client Name"
          value={form.client}
          onChange={(e) => setForm({ ...form, client: e.target.value })}
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <button className="btn-primary">Create Quote</button>
      </form>
    </div>
  );
}