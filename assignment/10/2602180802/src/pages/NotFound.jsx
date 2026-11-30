import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="card center-text">
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <Link className="btn" to="/">Kembali</Link>
    </div>
  );
}
