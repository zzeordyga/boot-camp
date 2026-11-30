import { useEffect, useState } from "react";
import { collection, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { getAuthErrorMessage } from "../utils/validation";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(
      collection(db, "users"),
      (snap) => {
        setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError(getAuthErrorMessage(err));
        setLoading(false);
      }
    );
    return unsub;
  }, []);

  const changeRole = async (uid, newRole) => {
    setError("");
    try {
      await updateDoc(doc(db, "users", uid), { role: newRole });
    } catch (err) {
      console.error(err);
      setError(getAuthErrorMessage(err));
    }
  };

  return (
    <div className="card">
      <h1>Admin Dashboard</h1>
      <p className="muted">Halaman ini hanya bisa diakses oleh role <b>admin</b>.</p>

      {error && <p className="error error-box">{error}</p>}
      {loading ? (
        <p>Memuat daftar user...</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      onChange={(e) => changeRole(u.id, e.target.value)}
                      disabled={u.id === user.uid} // cegah admin menurunkan role dirinya sendiri
                      title={u.id === user.uid ? "Tidak bisa mengubah role sendiri" : ""}
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
