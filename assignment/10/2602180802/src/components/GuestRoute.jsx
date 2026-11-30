import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Halaman login/register: kalau sudah login, arahkan ke halaman sesuai role
export default function GuestRoute() {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) return <p className="center-text">Memuat...</p>;

  if (isAuthenticated) {
    return <Navigate to={role === "admin" ? "/admin/dashboard" : "/user/profile"} replace />;
  }

  return <Outlet />;
}
