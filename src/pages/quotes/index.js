import Link from "next/link";
import { useState } from "react";

export default function Quotes() {
  const [quotes] = useState([
    { id: 1, client: "John Doe", amount: 1200, status: "Pending" },
    { id: 2, client: "Jane Smith", amount: 850, status: "Approved" },
  ]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>📄 Quotes</h1>
        <Link href="/quotes/new" className="btn-primary">+ New Quote</Link>
      </div>

      <div className="table">
        {quotes.map(q => (
          <div key={q.id} className="table-row">
            <div>{q.client}</div>
            <div>${q.amount}</div>
            <div className={`status ${q.status.toLowerCase()}`}>
              {q.status}
            </div>
            <div className="actions">
              <Link href={`/quotes/${q.id}`}>View</Link>
              <Link href={`/quotes/edit/${q.id}`}>Edit</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}