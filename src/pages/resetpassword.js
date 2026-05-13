import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function ResetPassword() {
  const router = useRouter();
  const [formData, setFormData] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const token = typeof router.query.token === "string" ? router.query.token : "";
  const email = typeof router.query.email === "string" ? router.query.email : "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!token) {
      newErrors.token = "This reset link is invalid or has expired.";
    }

    if (!formData.password) {
      newErrors.password = "New password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    } else if (!/\d/.test(formData.password)) {
      newErrors.password = "Password must include at least one number.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password.";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSuccess(true);

      setTimeout(() => {
        router.push("/login");
      }, 1200);
    } catch (error) {
      setErrors({ submit: "Unable to reset password right now. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create a new password</h2>
        <p className="auth-subtitle">
          {email
            ? `Resetting password for ${email}. Choose a strong new password below.`
            : "Choose a strong new password to secure your account."}
        </p>

        {errors.token && <p className="auth-error">{errors.token}</p>}

        {success ? (
          <>
            <div className="auth-success">
              Your password has been updated successfully. Redirecting to login...
            </div>
            <div className="auth-links">
              <Link href="/login">Go to Login</Link>
            </div>
          </>
        ) : (
          <>
            <form onSubmit={handleSubmit}>
              <input
                type="password"
                name="password"
                placeholder="New password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
              />
              {errors.password && <p className="auth-error">{errors.password}</p>}

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm new password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
              />
              {errors.confirmPassword && (
                <p className="auth-error">{errors.confirmPassword}</p>
              )}

              {errors.submit && <p className="auth-error">{errors.submit}</p>}

              <button type="submit" className="btn-primary full" disabled={isLoading}>
                {isLoading ? "Updating..." : "Update Password"}
              </button>
            </form>

            <div className="auth-links">
              <Link href="/forgotpassword">Request another link</Link>
              <Link href="/login">Back to Login</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
