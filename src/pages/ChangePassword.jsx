
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function ChangePassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = async () => {
    try {
      setLoading(true);

      await api.put("/me/change-password", form);

      toast.success("Password changed successfully");
      setForm({ currentPassword: "", newPassword: "" });

    } catch (err) {
      toast.error(err.response?.data?.message || "Change failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Change Password</h1>

      <div style={styles.card}>
        <input
          type="password"
          style={styles.input}
          value={form.currentPassword}
          onChange={(e) =>
            setForm({ ...form, currentPassword: e.target.value })
          }
          placeholder="Current Password"
        />

        <input
          type="password"
          style={styles.input}
          value={form.newPassword}
          onChange={(e) =>
            setForm({ ...form, newPassword: e.target.value })
          }
          placeholder="New Password"
        />

        <div style={styles.buttonRow}>
          <button
            style={{
              ...styles.primaryBtn,
              opacity: loading ? 0.7 : 1
            }}
            onClick={handleChange}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            style={styles.primaryBtn}
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    maxWidth: "900px",
    margin: "0 auto"
  },
  title: {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "20px"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.05)"
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "16px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0"
  },
  buttonRow: {
    display: "flex",
    gap: 12,
    marginTop: 12
  },
  primaryBtn: {
    padding: "10px 16px",
    borderRadius: "10px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.2s ease"
  }
};