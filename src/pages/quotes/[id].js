import { useRouter } from "next/router";
import Link from "next/link";

export default function QuoteDetails() {
  const { query } = useRouter();
  const { id } = query;

  const quote = {
    id,
    client: "John Doe",
    description: "Website Design",
    amount: 1200,
    status: "Pending",
  };

  return (
    <div className="page">
      <h1>📄 Quote #{id}</h1>

      <div className="card">
        <p><strong>Client:</strong> {quote.client}</p>
        <p><strong>Description:</strong> {quote.description}</p>
        <p><strong>Amount:</strong> ${quote.amount}</p>
        <p><strong>Status:</strong> {quote.status}</p>
      </div>

      <div className="actions">
        <Link href={`/quotes/edit/${id}`} className="btn-secondary">
          Edit
        </Link>
      </div>
    </div>
  );
}