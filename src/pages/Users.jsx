
// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Users() {
//   const { user } = useAuth(); // must contain _id (or id)
//   const currentUserId = user?._id || user?.id;

//   const [items, setItems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);

//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/users", {
//         params: { page, limit, search }
//       });

//       setItems(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [page]);

//   const onSearch = () => {
//     setPage(1);
//     fetchUsers();
//   };

//   const setRole = async (u, role) => {
//     // Prevent self role change
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(
//       `Are you sure you want to make "${u.name}" ${role}?`
//     );
//     if (!ok) return;

//     try {
//       await api.patch(`/users/${u._id}/role`, { role });
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to update role");
//     }
//   };

//   return (
//     <div style={styles.wrap}>
//       <div style={styles.headerRow}>
//         <h1 style={{ margin: 0 }}>Users</h1>

//         <div style={styles.searchRow}>
//           <input
//             placeholder="Search name/email..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && onSearch()}
//             style={styles.input}
//           />
//           <button onClick={onSearch} style={styles.primaryBtn}>
//             Search
//           </button>
//         </div>
//       </div>

//       <div style={styles.card}>
//         {loading ? (
//           <p>Loading...</p>
//         ) : items.length === 0 ? (
//           <div style={styles.empty}>
//             <b style={{ fontSize: 16 }}>No users found</b>
//             <p style={{ marginTop: 6, color: "#64748b" }}>
//               Try a different search.
//             </p>
//           </div>
//         ) : (
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={styles.th}>Name</th>
//                 <th style={styles.th}>Email</th>
//                 <th style={styles.th}>Role</th>
//                 <th style={styles.th}>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {items.map((u) => {
//                 const isMe = u._id === currentUserId;

//                 return (
//                   <tr key={u._id}>
//                     <td style={styles.td}>
//                       {u.name} {isMe && <span style={styles.meTag}>(You)</span>}
//                     </td>
//                     <td style={styles.td}>{u.email}</td>
//                     <td style={styles.td}>
//                       <span
//                         style={u.role === "admin" ? styles.badgeAdmin : styles.badgeUser}
//                       >
//                         {u.role}
//                       </span>
//                     </td>
//                     <td style={styles.td}>
//                       {u.role === "admin" ? (
//                         <button
//                           style={{
//                             ...styles.secondaryBtn,
//                             ...(isMe ? styles.disabledBtn : {})
//                           }}
//                           disabled={isMe}
//                           title={isMe ? "You cannot change your own role" : ""}
//                           onClick={() => setRole(u, "user")}
//                         >
//                           Make User
//                         </button>
//                       ) : (
//                         <button
//                           style={{
//                             ...styles.secondaryBtn,
//                             ...(isMe ? styles.disabledBtn : {})
//                           }}
//                           disabled={isMe}
//                           title={isMe ? "You cannot change your own role" : ""}
//                           onClick={() => setRole(u, "admin")}
//                         >
//                           Make Admin
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}

//         {/* Pagination */}
//         <div style={styles.pagination}>
//           <button
//             style={{ ...styles.secondaryBtn, ...(page <= 1 ? styles.disabledBtn : {}) }}
//             disabled={page <= 1}
//             onClick={() => setPage((p) => p - 1)}
//           >
//             Prev
//           </button>

//           <span style={{ fontWeight: 700 }}>
//             Page {page} / {totalPages}
//           </span>

//           <button
//             style={{
//               ...styles.secondaryBtn,
//               ...(page >= totalPages ? styles.disabledBtn : {})
//             }}
//             disabled={page >= totalPages}
//             onClick={() => setPage((p) => p + 1)}
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   wrap: {
//     width: "100%",
//     minWidth: 0
//   },

//   headerRow: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     gap: 12,
//     marginBottom: 16
//   },

//   searchRow: {
//     display: "flex",
//     gap: 10,
//     alignItems: "center"
//   },

//   input: {
//     padding: "10px 12px",
//     borderRadius: 10,
//     border: "1px solid #e2e8f0",
//     width: 280
//   },

//   card: {
//     background: "white",
//     borderRadius: 14,
//     padding: 16,
//     boxShadow: "0 4px 16px rgba(0,0,0,0.05)"
//   },

//   table: {
//     width: "100%",
//     borderCollapse: "collapse"
//   },

//   th: {
//     textAlign: "left",
//     padding: 12,
//     borderBottom: "1px solid #e2e8f0",
//     color: "#334155"
//   },

//   td: {
//     padding: 12,
//     borderBottom: "1px solid #f1f5f9",
//     verticalAlign: "middle"
//   },

//   badgeAdmin: {
//     padding: "3px 10px",
//     borderRadius: 999,
//     background: "#4f46e5",
//     color: "white",
//     fontSize: 12
//   },

//   badgeUser: {
//     padding: "3px 10px",
//     borderRadius: 999,
//     background: "#e5e7eb",
//     color: "#111827",
//     fontSize: 12
//   },

//   meTag: {
//     fontSize: 12,
//     fontWeight: 800,
//     color: "#64748b",
//     marginLeft: 6
//   },

//   primaryBtn: {
//     padding: "10px 14px",
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     borderRadius: 10,
//     cursor: "pointer",
//     fontWeight: 700
//   },

//   secondaryBtn: {
//     padding: "8px 12px",
//     background: "#ffffff",
//     border: "1px solid #e2e8f0",
//     borderRadius: 10,
//     cursor: "pointer",
//     fontWeight: 700
//   },

//   disabledBtn: {
//     opacity: 0.5,
//     cursor: "not-allowed"
//   },

//   pagination: {
//     marginTop: 14,
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center"
//   },

//   empty: {
//     padding: 20,
//     borderRadius: 12,
//     background: "#f8fafc"
//   }
// };







// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Users() {
//   const { user } = useAuth();
//   const currentUserId = user?._id || user?.id;

//   const [items, setItems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);

//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/users", {
//         params: { page, limit, search }
//       });

//       setItems(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//     // eslint-disable-next-line
//   }, [page]);

//   const onSearch = () => {
//     setPage(1);
//     fetchUsers();
//   };

//   /* =============================
//      ROLE CHANGE
//   ============================== */
//   const setRole = async (u, role) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(
//       `Are you sure you want to make "${u.name}" ${role}?`
//     );
//     if (!ok) return;

//     try {
//       await api.patch(`/users/${u._id}/role`, { role });
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to update role");
//     }
//   };

//   /* =============================
//      DELETE USER
//   ============================== */
//   const deleteUser = async (u) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(
//       `Are you sure you want to delete "${u.name}"?`
//     );
//     if (!ok) return;

//     try {
//       await api.delete(`/users/${u._id}`);
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to delete user");
//     }
//   };

//   return (
//     <div style={styles.wrap}>
//       <div style={styles.headerRow}>
//         <h1 style={{ margin: 0 }}>Users</h1>

//         <div style={styles.searchRow}>
//           <input
//             placeholder="Search name/email..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && onSearch()}
//             style={styles.input}
//           />
//           <button onClick={onSearch} style={styles.primaryBtn}>
//             Search
//           </button>
//         </div>
//       </div>

//       <div style={styles.card}>
//         {loading ? (
//           <p>Loading...</p>
//         ) : items.length === 0 ? (
//           <div style={styles.empty}>
//             <b>No users found</b>
//           </div>
//         ) : (
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={styles.th}>Name</th>
//                 <th style={styles.th}>Email</th>
//                 <th style={styles.th}>Role</th>
//                 <th style={styles.th}>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {items.map((u) => {
//                 const isMe = u._id === currentUserId;

//                 return (
//                   <tr key={u._id}>
//                     <td style={styles.td}>
//                       {u.name}
//                       {isMe && <span style={styles.meTag}>(You)</span>}
//                     </td>

//                     <td style={styles.td}>{u.email}</td>

//                     <td style={styles.td}>
//                       <span
//                         style={
//                           u.role === "admin"
//                             ? styles.badgeAdmin
//                             : styles.badgeUser
//                         }
//                       >
//                         {u.role}
//                       </span>
//                     </td>

//                     <td style={styles.td}>
//                       {/* ROLE BUTTON */}
//                       {u.role === "admin" ? (
//                         <button
//                           style={{
//                             ...styles.secondaryBtn,
//                             ...(isMe ? styles.disabledBtn : {})
//                           }}
//                           disabled={isMe}
//                           onClick={() => setRole(u, "user")}
//                         >
//                           Make User
//                         </button>
//                       ) : (
//                         <button
//                           style={{
//                             ...styles.secondaryBtn,
//                             ...(isMe ? styles.disabledBtn : {})
//                           }}
//                           disabled={isMe}
//                           onClick={() => setRole(u, "admin")}
//                         >
//                           Make Admin
//                         </button>
//                       )}

//                       {/* DELETE BUTTON */}
//                       <button
//                         style={{
//                           ...styles.deleteBtn,
//                           ...(isMe ? styles.disabledBtn : {})
//                         }}
//                         disabled={isMe}
//                         onClick={() => deleteUser(u)}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}

//         {/* Pagination */}
//         <div style={styles.pagination}>
//           <button
//             style={{
//               ...styles.secondaryBtn,
//               ...(page <= 1 ? styles.disabledBtn : {})
//             }}
//             disabled={page <= 1}
//             onClick={() => setPage((p) => p - 1)}
//           >
//             Prev
//           </button>

//           <span>
//             Page {page} / {totalPages}
//           </span>

//           <button
//             style={{
//               ...styles.secondaryBtn,
//               ...(page >= totalPages ? styles.disabledBtn : {})
//             }}
//             disabled={page >= totalPages}
//             onClick={() => setPage((p) => p + 1)}
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* =============================
//    STYLES
// ============================== */
// const styles = {
//   wrap: { width: "100%" },

//   headerRow: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 16
//   },

//   searchRow: { display: "flex", gap: 10 },

//   input: {
//     padding: "10px",
//     borderRadius: 10,
//     border: "1px solid #e2e8f0",
//     width: 260
//   },

//   card: {
//     background: "white",
//     borderRadius: 14,
//     padding: 16,
//     boxShadow: "0 4px 16px rgba(0,0,0,0.05)"
//   },

//   table: { width: "100%", borderCollapse: "collapse" },

//   th: {
//     textAlign: "left",
//     padding: 12,
//     borderBottom: "1px solid #e2e8f0"
//   },

//   td: {
//     padding: 12,
//     borderBottom: "1px solid #f1f5f9"
//   },

//   badgeAdmin: {
//     padding: "3px 10px",
//     borderRadius: 999,
//     background: "#4f46e5",
//     color: "white",
//     fontSize: 12
//   },

//   badgeUser: {
//     padding: "3px 10px",
//     borderRadius: 999,
//     background: "#e5e7eb",
//     fontSize: 12
//   },

//   meTag: {
//     fontSize: 12,
//     fontWeight: 800,
//     marginLeft: 6,
//     color: "#64748b"
//   },

//   primaryBtn: {
//     padding: "10px 14px",
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     borderRadius: 10,
//     cursor: "pointer"
//   },

//   secondaryBtn: {
//     padding: "8px 12px",
//     background: "#ffffff",
//     border: "1px solid #e2e8f0",
//     borderRadius: 10,
//     cursor: "pointer",
//     marginRight: 8
//   },

//   deleteBtn: {
//     padding: "8px 12px",
//     background: "#dc2626",
//     color: "white",
//     border: "none",
//     borderRadius: 10,
//     cursor: "pointer"
//   },

//   disabledBtn: {
//     opacity: 0.5,
//     cursor: "not-allowed"
//   },

//   pagination: {
//     marginTop: 16,
//     display: "flex",
//     justifyContent: "space-between"
//   },

//   empty: {
//     padding: 20,
//     background: "#f8fafc",
//     borderRadius: 12
//   }
// };







// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Users() {
//   const { user } = useAuth();
//   const currentUserId = user?._id || user?.id;
//   const tenantId = user?.tenantId;

//   const [items, setItems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);

//   /* ---------------- CREATE USER STATE ---------------- */
//   const [showForm, setShowForm] = useState(false);
//   const [newUser, setNewUser] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/users", {
//         params: { page, limit, search }
//       });

//       setItems(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [page]);

//   const onSearch = () => {
//     setPage(1);
//     fetchUsers();
//   };

//   /* =========================
//      CREATE USER
//   ========================== */
//   const createUser = async () => {
//     if (!newUser.name || !newUser.email || !newUser.password) {
//       return alert("All fields required");
//     }

//     try {
//       await api.post("/auth/register", {
//         ...newUser,
//         role: "user",
//         tenantId
//       });

//       setShowForm(false);
//       setNewUser({ name: "", email: "", password: "" });
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "User creation failed");
//     }
//   };

//   /* =========================
//      DELETE USER
//   ========================== */
//   const deleteUser = async (u) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(`Delete "${u.name}"?`);
//     if (!ok) return;

//     try {
//       await api.delete(`/users/${u._id}`);
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Delete failed");
//     }
//   };

//   return (
//     <div style={{ width: "100%" }}>
//       {/* HEADER */}
//       <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
//         <h1>Users</h1>

//         <div>
//           <button
//             onClick={() => setShowForm(!showForm)}
//             style={styles.primaryBtn}
//           >
//             {showForm ? "Cancel" : "+ Add User"}
//           </button>
//         </div>
//       </div>

//       {/* CREATE USER FORM */}
//       {showForm && (
//         <div style={styles.formCard}>
//           <input
//             placeholder="Name"
//             value={newUser.name}
//             onChange={(e) =>
//               setNewUser({ ...newUser, name: e.target.value })
//             }
//             style={styles.input}
//           />

//           <input
//             placeholder="Email"
//             value={newUser.email}
//             onChange={(e) =>
//               setNewUser({ ...newUser, email: e.target.value })
//             }
//             style={styles.input}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={newUser.password}
//             onChange={(e) =>
//               setNewUser({ ...newUser, password: e.target.value })
//             }
//             style={styles.input}
//           />

//           <button onClick={createUser} style={styles.primaryBtn}>
//             Create User
//           </button>
//         </div>
//       )}

//       {/* USERS TABLE */}
//       <div style={styles.card}>
//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <table style={{ width: "100%" }}>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Role</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {items.map((u) => {
//                 const isMe = u._id === currentUserId;

//                 return (
//                   <tr key={u._id}>
//                     <td>{u.name} {isMe && "(You)"}</td>
//                     <td>{u.email}</td>
//                     <td>{u.role}</td>
//                     <td>
//                       {!isMe && (
//                         <>
//                           <button
//                             style={styles.deleteBtn}
//                             onClick={() => deleteUser(u)}
//                           >
//                             Delete
//                           </button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ---------------- STYLES ---------------- */

// const styles = {
//   card: {
//     background: "white",
//     padding: 16,
//     borderRadius: 12
//   },
//   formCard: {
//     background: "#f8fafc",
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//     display: "flex",
//     gap: 10
//   },
//   input: {
//     padding: 10,
//     borderRadius: 8,
//     border: "1px solid #ddd"
//   },
//   primaryBtn: {
//     background: "#4f46e5",
//     color: "white",
//     padding: "8px 14px",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer"
//   },
//   deleteBtn: {
//     background: "#dc2626",
//     color: "white",
//     padding: "6px 10px",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer"
//   }
// };



// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Users() {
//   const { user } = useAuth();
//   const currentUserId = user?._id || user?.id;
//   const tenantId = user?.tenantId;

//   const [items, setItems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);

//   /* ---------- CREATE USER ---------- */
//   const [showForm, setShowForm] = useState(false);
//   const [newUser, setNewUser] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   /* ---------- FETCH USERS ---------- */
//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/users", {
//         params: { page, limit, search }
//       });

//       setItems(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [page]);

//   const handleSearch = () => {
//     setPage(1);
//     fetchUsers();
//   };

//   /* ---------- CREATE USER ---------- */
//   const createUser = async () => {
//     if (!newUser.name || !newUser.email || !newUser.password) {
//       return alert("All fields required");
//     }

//     try {
//       await api.post("/auth/register", {
//         ...newUser,
//         role: "user",
//         tenantId
//       });

//       setShowForm(false);
//       setNewUser({ name: "", email: "", password: "" });
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "User creation failed");
//     }
//   };

//   /* ---------- CHANGE ROLE ---------- */
//   const changeRole = async (u, role) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(`Make "${u.name}" ${role}?`);
//     if (!ok) return;

//     try {
//       await api.patch(`/users/${u._id}/role`, { role });
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Role update failed");
//     }
//   };

//   /* ---------- DELETE ---------- */
//   const deleteUser = async (u) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(`Delete "${u.name}"?`);
//     if (!ok) return;

//     try {
//       await api.delete(`/users/${u._id}`);
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Delete failed");
//     }
//   };

//   return (
//     <div style={styles.wrap}>
//       {/* HEADER */}
//       <div style={styles.headerRow}>
//         <h1 style={{ margin: 0 }}>Users</h1>

//         <div style={styles.headerRight}>
//           <input
//             placeholder="Search name/email..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//             style={styles.searchInput}
//           />

//           <button onClick={handleSearch} style={styles.secondaryBtn}>
//             Search
//           </button>

//           <button
//             onClick={() => setShowForm(!showForm)}
//             style={styles.primaryBtn}
//           >
//             {showForm ? "Cancel" : "+ Add User"}
//           </button>
//         </div>
//       </div>

//       {/* CREATE USER FORM */}
//       {showForm && (
//         <div style={styles.formCard}>
//           <input
//             placeholder="Name"
//             value={newUser.name}
//             onChange={(e) =>
//               setNewUser({ ...newUser, name: e.target.value })
//             }
//             style={styles.input}
//           />
//           <input
//             placeholder="Email"
//             value={newUser.email}
//             onChange={(e) =>
//               setNewUser({ ...newUser, email: e.target.value })
//             }
//             style={styles.input}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={newUser.password}
//             onChange={(e) =>
//               setNewUser({ ...newUser, password: e.target.value })
//             }
//             style={styles.input}
//           />

//           <button onClick={createUser} style={styles.primaryBtn}>
//             Create
//           </button>
//         </div>
//       )}

//       {/* TABLE */}
//       <div style={styles.card}>
//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th>Name</th>
//                 <th>Email</th>
//                 <th>Role</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {items.map((u) => {
//                 const isMe = u._id === currentUserId;

//                 return (
//                   <tr key={u._id}>
//                     <td>
//                       {u.name} {isMe && <span style={styles.meTag}>(You)</span>}
//                     </td>
//                     <td>{u.email}</td>
//                     <td>
//                       <span
//                         style={
//                           u.role === "admin"
//                             ? styles.badgeAdmin
//                             : styles.badgeUser
//                         }
//                       >
//                         {u.role}
//                       </span>
//                     </td>

//                     <td style={styles.actions}>
//                       {!isMe && (
//                         <>
//                           {u.role === "admin" ? (
//                             <button
//                               style={styles.secondaryBtn}
//                               onClick={() => changeRole(u, "user")}
//                             >
//                               Make User
//                             </button>
//                           ) : (
//                             <button
//                               style={styles.secondaryBtn}
//                               onClick={() => changeRole(u, "admin")}
//                             >
//                               Make Admin
//                             </button>
//                           )}

//                           <button
//                             style={styles.deleteBtn}
//                             onClick={() => deleteUser(u)}
//                           >
//                             Delete
//                           </button>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         )}

//         {/* PAGINATION */}
//         <div style={styles.pagination}>
//           <button
//             style={styles.secondaryBtn}
//             disabled={page <= 1}
//             onClick={() => setPage((p) => p - 1)}
//           >
//             Prev
//           </button>

//           <span>
//             Page {page} / {totalPages}
//           </span>

//           <button
//             style={styles.secondaryBtn}
//             disabled={page >= totalPages}
//             onClick={() => setPage((p) => p + 1)}
//           >
//             Next
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function Users() {
//   const { user } = useAuth();
//   const currentUserId = user?._id || user?.id;
//   const tenantId = user?.tenantId;

//   const [items, setItems] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);

//   const [showForm, setShowForm] = useState(false);
//   const [newUser, setNewUser] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   /* ---------- FETCH USERS ---------- */
//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/users", {
//         params: { page, limit, search }
//       });

//       setItems(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [page]);

//   const handleSearch = () => {
//     setPage(1);
//     fetchUsers();
//   };

//   /* ---------- CREATE USER ---------- */
//   const createUser = async () => {
//     if (!newUser.name || !newUser.email || !newUser.password) {
//       return alert("All fields required");
//     }

//     try {
//       await api.post("/auth/register", {
//         ...newUser,
//         role: "user",
//         tenantId
//       });

//       setShowForm(false);
//       setNewUser({ name: "", email: "", password: "" });
//       fetchUsers();
//     } catch (err) {
//       if (err.response?.status === 403) {
//         alert(
//           "🚫 Free Plan Limit Reached.\nUpgrade your plan to add more users."
//         );
//       } else {
//         alert(err.response?.data?.message || "User creation failed");
//       }
//     }
//   };

//   /* ---------- CHANGE ROLE ---------- */
//   const changeRole = async (u, role) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(`Make "${u.name}" ${role}?`);
//     if (!ok) return;

//     try {
//       await api.patch(`/users/${u._id}/role`, { role });
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Role update failed");
//     }
//   };

//   /* ---------- DELETE USER ---------- */
//   const deleteUser = async (u) => {
//     if (u._id === currentUserId) return;

//     const ok = window.confirm(`Delete "${u.name}"?`);
//     if (!ok) return;

//     try {
//       await api.delete(`/users/${u._id}`);
//       fetchUsers();
//     } catch (err) {
//       alert(err.response?.data?.message || "Delete failed");
//     }
//   };

//   return (
//     <div style={{ width: "100%" }}>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           marginBottom: 20
//         }}
//       >
//         <h1>Users</h1>

//         <div style={{ display: "flex", gap: 10 }}>
//           <input
//             placeholder="Search name/email..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <button onClick={handleSearch}>Search</button>

//           <button onClick={() => setShowForm(!showForm)}>
//             {showForm ? "Cancel" : "+ Add User"}
//           </button>
//         </div>
//       </div>

//       {showForm && (
//         <div style={{ marginBottom: 20 }}>
//           <input
//             placeholder="Name"
//             value={newUser.name}
//             onChange={(e) =>
//               setNewUser({ ...newUser, name: e.target.value })
//             }
//           />
//           <input
//             placeholder="Email"
//             value={newUser.email}
//             onChange={(e) =>
//               setNewUser({ ...newUser, email: e.target.value })
//             }
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={newUser.password}
//             onChange={(e) =>
//               setNewUser({ ...newUser, password: e.target.value })
//             }
//           />
//           <button onClick={createUser}>Create</button>
//         </div>
//       )}

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <table width="100%" border="1" cellPadding="10">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Role</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {items.map((u) => {
//               const isMe = u._id === currentUserId;

//               return (
//                 <tr key={u._id}>
//                   <td>
//                     {u.name} {isMe && "(You)"}
//                   </td>
//                   <td>{u.email}</td>
//                   <td>{u.role}</td>
//                   <td>
//                     {!isMe && (
//                       <>
//                         {u.role === "admin" ? (
//                           <button onClick={() => changeRole(u, "user")}>
//                             Make User
//                           </button>
//                         ) : (
//                           <button onClick={() => changeRole(u, "admin")}>
//                             Make Admin
//                           </button>
//                         )}

//                         <button
//                           onClick={() => deleteUser(u)}
//                           style={{ marginLeft: 8, color: "red" }}
//                         >
//                           Delete
//                         </button>
//                       </>
//                     )}
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       )}

//       <div style={{ marginTop: 20 }}>
//         <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
//           Prev
//         </button>

//         <span style={{ margin: "0 10px" }}>
//           Page {page} / {totalPages}
//         </span>

//         <button
//           disabled={page >= totalPages}
//           onClick={() => setPage(page + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }
// /* ---------- STYLES ---------- */

// const styles = {
//   wrap: { width: "100%" },

//   headerRow: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 20
//   },

//   headerRight: {
//     display: "flex",
//     gap: 10,
//     alignItems: "center"
//   },

//   searchInput: {
//     padding: "8px 10px",
//     borderRadius: 8,
//     border: "1px solid #e2e8f0"
//   },

//   card: {
//     background: "white",
//     borderRadius: 14,
//     padding: 16,
//     boxShadow: "0 4px 16px rgba(0,0,0,0.05)"
//   },

//   formCard: {
//     background: "#f8fafc",
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//     display: "flex",
//     gap: 10
//   },

//   input: {
//     padding: 8,
//     borderRadius: 8,
//     border: "1px solid #ddd"
//   },

//   table: {
//     width: "100%",
//     borderCollapse: "collapse"
//   },

//   actions: {
//     display: "flex",
//     gap: 8
//   },

//   badgeAdmin: {
//     background: "#4f46e5",
//     color: "white",
//     padding: "4px 10px",
//     borderRadius: 999,
//     fontSize: 12
//   },

//   badgeUser: {
//     background: "#e5e7eb",
//     padding: "4px 10px",
//     borderRadius: 999,
//     fontSize: 12
//   },

//   meTag: {
//     marginLeft: 6,
//     fontSize: 12,
//     color: "#64748b"
//   },

//   primaryBtn: {
//     background: "#4f46e5",
//     color: "white",
//     padding: "8px 12px",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer"
//   },

//   secondaryBtn: {
//     background: "#ffffff",
//     border: "1px solid #e2e8f0",
//     padding: "6px 10px",
//     borderRadius: 8,
//     cursor: "pointer"
//   },

//   deleteBtn: {
//     background: "#dc2626",
//     color: "white",
//     padding: "6px 10px",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer"
//   },

//   pagination: {
//     marginTop: 16,
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center"
//   }
// };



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