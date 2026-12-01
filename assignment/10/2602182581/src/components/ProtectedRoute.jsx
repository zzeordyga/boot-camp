"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({
  children,
  requiredRole,
}) {
  const { user, role, loading, authError } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading || authError) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (requiredRole && role !== requiredRole) {
      router.replace("/unauthorized");
    }
  }, [user, role, loading, authError, requiredRole, router]);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Verifying your access...</p>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="loading-state">
        <p className="error-message">{authError}</p>
      </div>
    );
  }

  if (!user) return null;

  if (requiredRole && role !== requiredRole) {
    return null;
  }

  return children;
}