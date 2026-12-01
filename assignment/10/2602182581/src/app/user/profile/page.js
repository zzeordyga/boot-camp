"use client";

import Link from "next/link";

import {
  UserCircle,
  Mail,
  ShieldCheck,
  Fingerprint,
} from "lucide-react";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

function ProfileContent() {
  const { user, role, profile } = useAuth();

  return (
    <div className="container dashboard-page">
      <div className="page-heading">
        <span className="eyebrow">MY ACCOUNT</span>
        <h1>User Profile</h1>
        <p>View your account information.</p>
      </div>

      <section className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <UserCircle size={56} />
          </div>

          <div>
            <h2>
              {profile?.name || user.displayName || "User"}
            </h2>

            <span className={`role-badge ${role || "user"}`}>
              {role || "Unassigned"}
            </span>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-item">
            <Mail size={22} />

            <div>
              <span>Email Address</span>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="detail-item">
            <ShieldCheck size={22} />

            <div>
              <span>Account Role</span>
              <p>{role || "Not assigned"}</p>
            </div>
          </div>

          <div className="detail-item">
            <Fingerprint size={22} />

            <div>
              <span>User ID</span>
              <p>{user.uid}</p>
            </div>
          </div>
        </div>

        {!profile && (
          <p className="error-message">
            Your account profile is incomplete.
            Please contact the administrator.
          </p>
        )}

        {role === "admin" && (
          <Link
            href="/admin/dashboard"
            className="button button-primary"
          >
            Open Admin Dashboard
          </Link>
        )}
      </section>
    </div>
  );
}

export default function UserProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}