"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, role, logout, loading } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    try {
      await logout();
      router.replace("/login");
    } catch {
      alert("Unable to log out. Please try again.");
    }
  }

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link href="/" className="brand">
          <ShieldCheck size={28} />
          <span>AccessHub</span>
        </Link>

        <nav className="nav-links">
          <Link href="/">Home</Link>

          {!loading && (
            user ? (
              <>
                <Link href="/user/profile">Profile</Link>

                {role === "admin" && (
                  <Link href="/admin/dashboard">
                    Dashboard
                  </Link>
                )}

                <button
                  className="logout-button"
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login">Login</Link>

                <Link
                  href="/register"
                  className="button button-primary"
                >
                  Register
                </Link>
              </>
            )
          )}
        </nav>
      </div>
    </header>
  );
}