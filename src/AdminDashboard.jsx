// AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth, db } from "./firebase-config";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import "./App.css";

export default function AdminDashboard() {
  const [activePage, setActivePage] = useState("overview");
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, activeUsers: 0 });

  // Fetch users from Firestore
  useEffect(() => {
    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, "users"));
      const userList = [];
      querySnapshot.forEach((docSnap) => {
        userList.push({ id: docSnap.id, ...docSnap.data() });
      });
      setUsers(userList);

      // Example stats
      setStats({
        totalUsers: userList.length,
        activeUsers: userList.filter((u) => u.lastLogin).length,
      });
    };
    fetchUsers();
  }, []);

  // Promote a user to admin
  const makeAdmin = async (id) => {
    const userRef = doc(db, "users", id);
    await updateDoc(userRef, { role: "admin" });
    alert("User promoted to Admin!");
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: "admin" } : u))
    );
  };

  // Sidebar pages
  const pages = [
    { key: "overview", label: "Overview" },
    { key: "analytics", label: "Analytics" },
    { key: "users", label: "Users" },
    { key: "admin", label: "Admin Management" },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>CyberShield</h2>
        <nav>
          {pages.map((p) => (
            <button
              key={p.key}
              onClick={() => setActivePage(p.key)}
              className={activePage === p.key ? "active" : ""}
            >
              {p.label}
            </button>
          ))}
        </nav>
        <button
          className="logout-btn"
          onClick={() => signOut(auth)}
          style={{ marginBottom: "1rem" }} // ensures visibility
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activePage === "overview" && (
          <div className="page-section">
            <h1>Overview</h1>
            <div className="metrics-container">
              <div className="metric-card">
                <h3>Total Users</h3>
                <p>{stats.totalUsers}</p>
              </div>
              <div className="metric-card">
                <h3>Active Users</h3>
                <p>{stats.activeUsers}</p>
              </div>
            </div>
          </div>
        )}

        {activePage === "analytics" && (
          <div className="page-section">
            <h1>User Activity</h1>
            <div className="chart-section">
              {users.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={users.map((u) => ({ name: u.email, logins: u.logins || 0 }))}>
                    <XAxis dataKey="name" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="logins" fill="#1abc9c" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p>No data available</p>
              )}
            </div>
          </div>
        )}

        {activePage === "users" && (
          <div className="page-section">
            <h1>All Users</h1>
            <div className="users-container">
              {users.map((user) => (
                <div key={user.id} className="user-card">
                  <p><strong>{user.email}</strong></p>
                  <p>Role: {user.role}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activePage === "admin" && (
          <div className="page-section">
            <h1>Admin Management</h1>
            <p>Promote normal users to admins.</p>
            <div className="users-container">
              {users
                .filter((u) => u.role !== "admin")
                .map((user) => (
                  <div key={user.id} className="user-card">
                    <p><strong>{user.email}</strong></p>
                    <p>Role: {user.role}</p>
                    <button onClick={() => makeAdmin(user.id)}>Make Admin</button>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
