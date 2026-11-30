import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="card center-text">
      <h1>403 - Akses Ditolak</h1>
      <p>Kamu tidak punya izin untuk membuka halaman ini.</p>
      <Link className="btn" to="/">Kembali</Link>
    </div>
  );
}
