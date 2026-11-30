import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { getAuthErrorMessage, validateEmail } from "../utils/validation";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const next = {
      email: validateEmail(form.email),
      password: form.password ? "" : "Password wajib diisi.",
    };
    setErrors(next);
    if (next.email || next.password) return;

    setSubmitting(true);
    try {
      // Auth persistence: local = tetap login setelah browser ditutup, session = hilang saat tab ditutup
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, form.email.trim(), form.password);

      // Setelah login, GuestRoute akan mengarahkan sesuai role. Jika sebelumnya
      // ditolak dari halaman terproteksi, kembali ke halaman tersebut.
      const from = location.state?.from?.pathname;
      navigate(from || "/", { replace: true });
    } catch (err) {
      console.error(err);
      setServerError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card form-card">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
          required autoComplete="email" />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="password">Password</label>
        <div className="password-field">
          <input id="password" name="password" type={showPassword ? "text" : "password"}
            value={form.password} onChange={handleChange} required autoComplete="current-password" />
          <button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
            aria-pressed={showPassword} title={showPassword ? "Sembunyikan password" : "Tampilkan password"}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
              {showPassword && <path d="m3 3 18 18" />}
            </svg>
          </button>
        </div>
        {errors.password && <p className="error">{errors.password}</p>}

        <label className="checkbox">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          Ingat saya (persistence: {remember ? "local" : "session"})
        </label>

        {serverError && <p className="error error-box">{serverError}</p>}

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Masuk..." : "Login"}
        </button>
      </form>
      <p className="muted">
        Belum punya akun? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}
