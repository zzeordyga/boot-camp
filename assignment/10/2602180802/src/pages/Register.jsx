import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import {
  getAuthErrorMessage,
  validateConfirmPassword,
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validation";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const next = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: validateConfirmPassword(form.password, form.confirm),
    };
    setErrors(next);
    return Object.values(next).every((msg) => !msg);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      // 1. Buat akun di Firebase Authentication (password di-hash oleh Firebase)
      const cred = await createUserWithEmailAndPassword(auth, form.email.trim(), form.password);
      await updateProfile(cred.user, { displayName: form.name.trim() });

      // 2. Simpan data + role di Firestore. Role SELALU 'user' saat register;
      //    Security Rules menolak jika client mencoba mengirim role lain.
      await setDoc(doc(db, "users", cred.user.uid), {
        name: form.name.trim(),
        email: cred.user.email,
        role: "user",
        createdAt: serverTimestamp(),
      });

      navigate("/user/profile", { replace: true });
    } catch (err) {
      console.error(err);
      setServerError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card form-card">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nama</label>
        <input id="name" name="name" type="text" value={form.name} onChange={handleChange}
          required minLength={2} maxLength={50} autoComplete="name" />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange}
          required autoComplete="email" />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="password">Password</label>
        <div className="password-field">
          <input id="password" name="password" type={showPassword ? "text" : "password"}
            value={form.password} onChange={handleChange} required minLength={8} autoComplete="new-password" />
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

        <label htmlFor="confirm">Konfirmasi Password</label>
        <div className="password-field">
          <input id="confirm" name="confirm" type={showConfirm ? "text" : "password"}
            value={form.confirm} onChange={handleChange} required minLength={8} autoComplete="new-password" />
          <button className="password-toggle" type="button" onClick={() => setShowConfirm(!showConfirm)}
            aria-label={showConfirm ? "Sembunyikan password" : "Tampilkan password"}
            aria-pressed={showConfirm} title={showConfirm ? "Sembunyikan password" : "Tampilkan password"}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
              {showConfirm && <path d="m3 3 18 18" />}
            </svg>
          </button>
        </div>
        {errors.confirm && <p className="error">{errors.confirm}</p>}

        {serverError && <p className="error error-box">{serverError}</p>}

        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Mendaftar..." : "Register"}
        </button>
      </form>
      <p className="muted">
        Sudah punya akun? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
