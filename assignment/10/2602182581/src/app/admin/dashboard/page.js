"use client";

import { useEffect, useState } from "react";

import {
  Users,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import ProtectedRoute from "@/components/ProtectedRoute";

function DashboardContent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const userList = snapshot.docs.map(
          (document) => ({
            id: document.id,
            ...document.data(),
          })
        );

        setUsers(userList);
        setLoading(false);
        setError("");
      },
      () => {
        setUsers([]);
        setError("Unable to retrieve user data.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const userCount = users.filter(
    (user) => user.role === "user"
  ).length;

  return (
    <div className="container dashboard-page">
      <div className="page-heading">
        <span className="eyebrow">ADMINISTRATION</span>
        <h1>Admin Dashboard</h1>
        <p>Monitor registered users and account roles.</p>
      </div>

      <section className="stats-grid">
        <div className="stat-card">
          <Users size={26} />
          <p>Total Accounts</p>
          <h2>{users.length}</h2>
        </div>

        <div className="stat-card">
          <ShieldCheck size={26} />
          <p>Administrators</p>
          <h2>{adminCount}</h2>
        </div>

        <div className="stat-card">
          <UserRound size={26} />
          <p>Regular Users</p>
          <h2>{userCount}</h2>
        </div>
      </section>

      <section className="table-card">
        <div className="table-heading">
          <h2>Registered Users</h2>
          <span>{users.length} accounts</span>
        </div>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {loading ? (
          <p className="muted">Loading users...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Registered</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={4}>
                      No registered users found.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>

                      <td>
                        <span
                          className={`role-badge ${user.role}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td>
                        {user.createdAt
                          ?.toDate()
                          .toLocaleDateString() || "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <DashboardContent />
    </ProtectedRoute>
  );
}