import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="auth-page">
      <div className="auth-card unauthorized-card">
        <div className="denied-icon">
          <ShieldAlert size={48} />
        </div>

        <span className="eyebrow">403 — FORBIDDEN</span>

        <h1>Access Denied</h1>

        <p className="muted">
          You do not have the required permissions
          to access this page.
        </p>

        <Link
          href="/user/profile"
          className="button button-primary full-width"
        >
          Back to Profile
        </Link>

        <Link href="/" className="back-link">
          Return to Home
        </Link>
      </div>
    </div>
  );
}