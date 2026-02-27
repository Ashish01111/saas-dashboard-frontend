import { useEffect, useState } from "react";
import api from "../api/axios";
import Kpi from "../components/Kpi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const [me, setMe] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    let alive = true;

    api
      .get("/me")
      .then((res) => {
        if (alive) setMe(res.data);
      })
      .catch((err) => {
        // If token invalid/expired, logout once in a controlled way
        if (err.response?.status === 401) {
          logout();
          navigate("/login", { replace: true });
          return;
        }
        console.log("Failed to load /me:", err);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [logout, navigate]);

  if (loading) return <p>Loading...</p>;
  if (!me) return <p>Failed to load user dashboard</p>;

  const { user, plan, usage, subscription } = me;

  const usagePercent =
    usage?.limit > 0 ? Math.min(100, Math.round((usage.used / usage.limit) * 100)) : 0;

  return (
    <>
      <h1>Dashboard</h1>

      <div style={styles.cards}>
        <Kpi title="Plan" value={plan} />
        <Kpi title="Subscription" value={subscription?.status || "inactive"} />
        <Kpi title="Usage" value={`${usage.used} / ${usage.limit}`} />
        <Kpi title="Usage %" value={`${usagePercent}%`} />
      </div>

      <div style={styles.section}>
        <h3>My Usage</h3>
        <p style={{ marginBottom: 10, color: "#334155" }}>
          You have used <b>{usage.used}</b> out of <b>{usage.limit}</b>.
        </p>

        <div style={styles.progressBg}>
          <div style={{ ...styles.progressFill, width: `${usagePercent}%` }} />
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
          <button type="button" style={styles.primaryBtn}>Upgrade Plan</button>
          <button type="button" style={styles.secondaryBtn}>View Billing</button>
        </div>
      </div>

      <div style={styles.section}>
        <h3>My Profile</h3>

        <div style={styles.profileGrid}>
          <div>
            <div style={styles.label}>Name</div>
            <div style={styles.value}>{user.name}</div>
          </div>

          <div>
            <div style={styles.label}>Email</div>
            <div style={styles.value}>{user.email}</div>
          </div>

          <div>
            <div style={styles.label}>Role</div>
            <div style={styles.value}>{user.role}</div>
          </div>

          <div>
            <div style={styles.label}>Tenant</div>
            <div style={styles.value}>{user.tenantId || "N/A"}</div>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h3>Quick Actions</h3>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button
            type="button"
            style={styles.secondaryBtn}
            onClick={() => navigate("/update-profile")}
          >
            Update Profile
          </button>

          <button
            type="button"
            style={styles.secondaryBtn}
            onClick={() => navigate("/change-password")}
          >
            Change Password
          </button>

          <button
            type="button"
            style={styles.primaryBtn}
            onClick={() => navigate("/support")}
          >
            Support
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  cards: { display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 20 },
  section: {
    marginTop: 24,
    background: "white",
    borderRadius: 14,
    padding: 24,
    boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
    width: "100%",
    minWidth: 0,
  },
  progressBg: { height: 12, background: "#e5e7eb", borderRadius: 999, overflow: "hidden" },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #4f46e5, #6366f1)" },
  profileGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginTop: 12,
  },
  label: { fontSize: 12, color: "#64748b", fontWeight: 800 },
  value: { fontSize: 15, color: "#0f172a", fontWeight: 700, marginTop: 4 },

  
  primaryBtn: {
    padding: "10px 14px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },

  
  secondaryBtn: {
    padding: "10px 14px",
    background: "white",
    border: "1px solid #e2e8f0",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },
};