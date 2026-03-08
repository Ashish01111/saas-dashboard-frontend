


import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Users() {
  const { user } = useAuth();
  const currentUserId = user?._id || user?.id;
  const tenantId = user?.tenantId;

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users", {
        params: { page, limit, search }
      });
      setItems(res.data.users || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleSearch = () => {
    setPage(1);
    fetchUsers();
  };

  const createUser = async () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      return alert("All fields required");
    }

    try {
      await api.post("/auth/register", {
        ...newUser,
        role: "user",
        tenantId
      });

      setShowForm(false);
      setNewUser({ name: "", email: "", password: "" });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "User creation failed");
    }
  };

  const changeRole = async (u, role) => {
    if (u._id === currentUserId) return;

    const ok = window.confirm(`Make "${u.name}" ${role}?`);
    if (!ok) return;

    try {
      await api.patch(`/users/${u._id}/role`, { role });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Role update failed");
    }
  };

  const deleteUser = async (u) => {
    if (u._id === currentUserId) return;

    const ok = window.confirm(`Delete "${u.name}"?`);
    if (!ok) return;

    try {
      await api.delete(`/users/${u._id}`);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Users</h1>
          <p style={styles.subtitle}></p>
        </div>

        <div style={styles.headerActions}>
          <input
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
          <button onClick={handleSearch} style={styles.searchBtn}>
            Search
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            style={styles.primaryBtn}
          >
            {showForm ? "Cancel" : "+ Add User"}
          </button>
        </div>
      </div>

      {/* CREATE FORM */}
      {showForm && (
        <div style={styles.formCard}>
          <input
            placeholder="Full Name"
            value={newUser.name}
            onChange={(e) =>
              setNewUser({ ...newUser, name: e.target.value })
            }
            style={styles.input}
          />
          <input
            placeholder="Email Address"
            value={newUser.email}
            onChange={(e) =>
              setNewUser({ ...newUser, email: e.target.value })
            }
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={newUser.password}
            onChange={(e) =>
              setNewUser({ ...newUser, password: e.target.value })
            }
            style={styles.input}
          />
          <button onClick={createUser} style={styles.primaryBtn}>
            Create User
          </button>
        </div>
      )}

      {/* TABLE CARD */}
      <div style={styles.card}>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Role</th>
                <th style={styles.thRight}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((u) => {
                const isMe = u._id === currentUserId;
                return (
                  <tr key={u._id} style={styles.row}>
                    <td style={styles.td}>
                      {u.name}
                      {isMe && <span style={styles.youTag}>You</span>}
                    </td>
                    <td style={styles.tdMuted}>{u.email}</td>
                    <td style={styles.td}>
                      <span
                        style={
                          u.role === "admin"
                            ? styles.adminBadge
                            : styles.userBadge
                        }
                      >
                        {u.role}
                      </span>
                    </td>
                    <td style={styles.actions}>
                      {!isMe && (
                        <>
                          <button
                            style={styles.secondaryBtn}
                            onClick={() =>
                              changeRole(
                                u,
                                u.role === "admin" ? "user" : "admin"
                              )
                            }
                          >
                            {u.role === "admin"
                              ? "Make User"
                              : "Make Admin"}
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() => deleteUser(u)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {/* PAGINATION */}
        <div style={styles.pagination}>
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            style={styles.paginationBtn}
          >
            Prev
          </button>
          <span>
            Page {page} / {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            style={styles.paginationBtn}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "40px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: "30px"
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: 700
  },
  subtitle: {
    margin: "4px 0 0 0",
    color: "#64748b"
  },
  headerActions: {
    display: "flex",
    gap: "12px",
    alignItems: "center"
  },
  searchInput: {
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0"
  },
  searchBtn: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    background: "white",
    cursor: "pointer"
  },
  primaryBtn: {
    padding: "10px 16px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: 600,
    cursor: "pointer"
  },
  formCard: {
    background: "#f8fafc",
    padding: "20px",
    borderRadius: "16px",
    marginBottom: "20px",
    display: "flex",
    gap: "12px"
  },
  input: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0"
  },
  card: {
    background: "white",
    borderRadius: "18px",
    padding: "20px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.05)"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    textAlign: "left",
    paddingBottom: "12px",
    color: "#64748b",
    fontSize: "14px"
  },
  thRight: {
    textAlign: "right",
    paddingBottom: "12px",
    color: "#64748b",
    fontSize: "14px"
  },
  row: {
    borderTop: "1px solid #f1f5f9"
  },
  td: {
    padding: "16px 0"
  },
  tdMuted: {
    color: "#64748b",
    padding: "16px 0"
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px"
  },
  secondaryBtn: {
    background: "#f1f5f9",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  deleteBtn: {
    background: "#fee2e2",
    color: "#dc2626",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  adminBadge: {
    background: "#e0e7ff",
    color: "#4338ca",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px"
  },
  userBadge: {
    background: "#f1f5f9",
    color: "#334155",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "12px"
  },
  youTag: {
    marginLeft: "8px",
    fontSize: "12px",
    color: "#94a3b8"
  },
  pagination: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  paginationBtn: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    background: "white",
    cursor: "pointer"
  }
};