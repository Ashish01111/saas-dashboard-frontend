// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import Kpi from "../components/Kpi";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer
// } from "recharts";

// export default function AdminDashboard({ data }) {
//   const [users, setUsers] = useState([]);

//   const loadUsers = async () => {
//     try {
//       const res = await api.get("/users?page=1&limit=10&search=");
//       setUsers(res.data.users || []);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     loadUsers();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   return (
//     <>
//       <h1>Dashboard</h1>

//       {/* KPI Cards */}
//       <div style={styles.cards}>
//         <Kpi title="Plan" value={data.plan} />
//         <Kpi title="Total Users" value={data.totalUsers} />
//         <Kpi title="Admins" value={data.admins} />
//         <Kpi title="Active Users" value={data.activeUsers} />
//         <Kpi title="Inactive Users" value={data.inactiveUsers} />
//         <Kpi
//           title="Usage %"
//           value={data.maxUsers >= 9999 ? "-" : `${data.usagePercent || 0}%`}
//         />
//       </div>

//       {/* Usage Progress */}
//       {data.maxUsers < 9999 && (
//         <div style={{ marginBottom: 24 }}>
//           <p style={{ marginBottom: 8 }}>
//             <b>Usage:</b> {data.totalUsers} / {data.maxUsers}
//           </p>

//           <div style={styles.progressBg}>
//             <div
//               style={{
//                 ...styles.progressFill,
//                 width: `${data.usagePercent || 0}%`
//               }}
//             />
//           </div>
//         </div>
//       )}

//       {/* Chart (Admin only) */}
//       <div style={styles.section}>
//         <h3>User Growth (Last 6 Months)</h3>

//         <div style={styles.chartWrapper}>
//           <ResponsiveContainer width="100%" height={320}>
//             <BarChart data={data.monthlyNewUsers || []}>
//               <XAxis dataKey="name" />
//               <YAxis allowDecimals={false} />
//               <Tooltip />
//               <Bar dataKey="users" fill="#4f46e5" radius={[6, 6, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* Users List (Admin only) */}
//       <div style={styles.section}>
//         <h3>Users List</h3>

//         {users.map((u) => (
//           <div key={u._id} style={styles.userCard}>
//             <div>
//               <b>{u.name}</b> — {u.email}
//             </div>
//             <span style={u.role === "admin" ? styles.badgeAdmin : styles.badgeUser}>
//               {u.role}
//             </span>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// const styles = {
//   cards: {
//     display: "flex",
//     flexWrap: "wrap",
//     gap: 12,
//     marginBottom: 20
//   },

//   section: {
//     marginTop: 30,
//     background: "white",
//     borderRadius: 14,
//     padding: 24,
//     boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
//     width: "100%",
//     minWidth: 0
//   },

//   chartWrapper: {
//     width: "100%",
//     minWidth: 0
//   },

//   progressBg: {
//     height: 12,
//     background: "#e5e7eb",
//     borderRadius: 999,
//     overflow: "hidden"
//   },

//   progressFill: {
//     height: "100%",
//     background: "linear-gradient(90deg, #4f46e5, #6366f1)"
//   },

//   userCard: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 14,
//     borderRadius: 10,
//     background: "#fafafa",
//     marginTop: 10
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
//   }
// };





import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Kpi from "../components/Kpi";
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts";


export default function AdminDashboard({ data }) {
  const navigate = useNavigate();

  const [recentUsers, setRecentUsers] = useState([]);
  const [health, setHealth] = useState({ ok: false, text: "Checking..." });

  const loadRecentUsers = async () => {
    try {
      const res = await api.get("/users", {
        params: { page: 1, limit: 5, search: "" }
      });
      setRecentUsers(res.data.users || []);
    } catch (err) {
      console.log(err);
      setRecentUsers([]);
    }
  };

  const loadHealth = async () => {
    try {
      const res = await api.get("/health");
      const msg =
        res.data?.status || res.data?.message || "Backend is running";
      setHealth({ ok: true, text: msg });
    } catch (err) {
      
      setHealth({ ok: false, text: "Backend down / not reachable" });
    }
  };

  useEffect(() => {
    loadRecentUsers();
    loadHealth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h1>Dashboard</h1>

     
      {/* 🔵 Quick Actions */}
<div style={{ marginBottom: 24 }}>
  <h3 style={{ marginBottom: 10 }}>Quick Actions</h3>

  <div style={{ display: "flex", gap: 12 }}>
    <button
      onClick={() => navigate("/update-profile")}
      style={styles.primaryBtn}
    >
      Update Profile
    </button>

    <button
      onClick={() => navigate("/change-password")}
      style={styles.primaryBtn}
    >
      Change Password
    </button>

    <button
      onClick={() => navigate("/support")}
      style={styles.primaryBtn}
    >
      Support
    </button>
  </div>
</div>


      {/* KPI Cards */}
      <div style={styles.cards}>
        <Kpi title="Plan" value={data.plan} />
        <Kpi title="Total Users" value={data.totalUsers} />
        <Kpi title="Admins" value={data.admins} />
        <Kpi title="Active Users" value={data.activeUsers} />
        <Kpi title="Inactive Users" value={data.inactiveUsers} />
        <Kpi
          title="Usage %"
          value={data.maxUsers >= 9999 ? "-" : `${data.usagePercent || 0}%`}
        />

        {/* System Status */}
        <div style={styles.systemCard}>
          <div style={styles.systemTitle}>System Status</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                ...styles.dot,
                background: health.ok ? "#22c55e" : "#ef4444"
              }}
            />
            <span style={{ fontWeight: 700, color: "#0f172a" }}>
              {health.ok ? "Running" : "Down"}
            </span>
          </div>
          <div style={styles.systemText}>{health.text}</div>
        </div>
      </div>

      {/* Usage Progress */}
      {data.maxUsers < 9999 && (
        <div style={{ marginBottom: 24 }}>
          <p style={{ marginBottom: 8 }}>
            <b>Usage:</b> {data.totalUsers} / {data.maxUsers}
          </p>

          <div style={styles.progressBg}>
            <div
              style={{
                ...styles.progressFill,
                width: `${data.usagePercent || 0}%`
              }}
            />
          </div>
        </div>
      )}

      {/* Chart */}
      <div style={styles.section}>
        <h3>User Growth (Last 6 Months)</h3>

        <div style={styles.chartWrapper}>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={data.monthlyNewUsers || []}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="users" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Users + View All */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h3 style={{ margin: 0 }}>Recent Users</h3>
          <button
            onClick={() => navigate("/users")}
            style={styles.primaryBtn}
          >
            View All Users →
          </button>
        </div>

        {recentUsers.length === 0 ? (
          <p style={{ color: "#64748b" }}>No users to show.</p>
        ) : (
          <div style={{ display: "grid", gap: 10 }}>
            {recentUsers.map((u) => (
              <div key={u._id} style={styles.userRow}>
                <div>
                  <b>{u.name}</b> — {u.email}
                </div>
                <span
                  style={u.role === "admin" ? styles.badgeAdmin : styles.badgeUser}
                >
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

const styles = {
  cards: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
    alignItems: "stretch"
  },

  section: {
    marginTop: 30,
    background: "white",
    borderRadius: 14,
    padding: 24,
    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
    width: "100%",
    minWidth: 0
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    marginBottom: 14
  },

  chartWrapper: {
    width: "100%",
    minWidth: 0
  },

  progressBg: {
    height: 12,
    background: "#e5e7eb",
    borderRadius: 999,
    overflow: "hidden"
  },

  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #4f46e5, #6366f1)"
  },

  userRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
    background: "#fafafa"
  },

  badgeAdmin: {
    padding: "3px 10px",
    borderRadius: 999,
    background: "#4f46e5",
    color: "white",
    fontSize: 12
  },

  badgeUser: {
    padding: "3px 10px",
    borderRadius: 999,
    background: "#e5e7eb",
    color: "#111827",
    fontSize: 12
  },

  primaryBtn: {
    padding: "10px 14px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
    whiteSpace: "nowrap"
  },
  secondaryBtn: {
    padding: "10px 16px",
    borderRadius: 8,
    border: "1px solid #cbd5e1",
    background: "white",
    cursor: "pointer",
    fontWeight: 600
  },

  // System Status Card
  systemCard: {
    minWidth: 240,
    padding: 14,
    borderRadius: 14,
    background: "white",
    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: 6
  },

  systemTitle: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: 800
  },

  systemText: {
    fontSize: 12,
    color: "#64748b"
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 999
  }
 
};