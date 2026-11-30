import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, profile, role } = useAuth();

  return (
    <div className="card">
      <h1>User Profile</h1>
      <p className="muted">Halaman ini bisa diakses semua user yang sudah login.</p>

      {!profile ? (
        <p>Memuat data profil...</p>
      ) : (
        <dl className="details">
          <dt>Nama</dt>
          <dd>{profile.name}</dd>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Role</dt>
          <dd><span className={`badge badge-${role}`}>{role}</span></dd>
          <dt>UID</dt>
          <dd><code>{user.uid}</code></dd>
          <dt>Terdaftar</dt>
          <dd>{profile.createdAt?.toDate ? profile.createdAt.toDate().toLocaleString() : "-"}</dd>
        </dl>
      )}
    </div>
  );
}
