import { useState } from "react";
import Link from "next/link";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitted(true);
    } catch (submitError) {
      setError("We couldn't send the reset link. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Reset Password</h2>
        <p className="auth-subtitle">
          Enter your email address and we'll send you a password reset link.
        </p>

        {submitted ? (
          <>
            <div className="auth-success">
              Reset instructions have been sent to <strong>{email}</strong>.
            </div>

            <div className="auth-actions">
              <Link
                href={`/resetpassword?token=demo-reset-token&email=${encodeURIComponent(email)}`}
                className="btn-primary full"
              >
                Open Reset Password Page
              </Link>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="btn-primary full" disabled={isLoading}>
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}

        <div className="auth-links">
          <Link href="/login">Back to Login</Link>
          <Link href="/signup">Create account</Link>
        </div>
      </div>
    </div>
  );
}