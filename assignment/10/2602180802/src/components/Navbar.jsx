import { Link, NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, role, profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        Case 10 Auth
      </Link>

      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <NavLink to="/user/profile">Profile</NavLink>
            {role === "admin" && <NavLink to="/admin/dashboard">Admin Dashboard</NavLink>}
            <span className="nav-user">
              {profile?.name ?? "..."} {role && <span className={`badge badge-${role}`}>{role}</span>}
            </span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
