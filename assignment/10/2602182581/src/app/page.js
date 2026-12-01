import Link from "next/link";

import {
  ShieldCheck,
  LockKeyhole,
  Users,
  ArrowRight,
  Database,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-badge">
          <ShieldCheck size={16} />
          Firebase Authentication
        </div>

        <h1>
          Secure access.
          <br />
          <span>Simple authentication.</span>
        </h1>

        <p>
          A modern authentication platform powered by
          Firebase, featuring secure user management,
          role-based authorization, and protected routes.
        </p>

        <div className="hero-actions">
          <Link
            href="/register"
            className="button button-primary"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/login"
            className="button button-secondary"
          >
            Sign In
          </Link>
        </div>
      </section>

      <section className="features-grid">
        <article className="feature-card">
          <LockKeyhole size={30} />
          <h3>Secure Authentication</h3>
          <p>
            Register and sign in securely using Firebase
            email and password authentication.
          </p>
        </article>

        <article className="feature-card">
          <Users size={30} />
          <h3>Role-Based Access</h3>
          <p>
            Separate user and administrator permissions
            through role-based authorization.
          </p>
        </article>

        <article className="feature-card">
          <Database size={30} />
          <h3>Protected Database</h3>
          <p>
            Protect sensitive information using
            Cloud Firestore Security Rules.
          </p>
        </article>
      </section>
    </div>
  );
}