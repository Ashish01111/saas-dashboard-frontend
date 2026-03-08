import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ from context

  const handleLogin = async () => {
    try {
      setError("");

      const cleanEmail = email.trim();

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail)) {
        setError("Please enter a valid email address");
        return;
      }

      if (!password) {
        setError("Password is required");
        return;
      }

      setLoading(true);

      const res = await api.post("/auth/login", {
        email: cleanEmail,
        password
      });

      // ✅ Use context login (NOT localStorage directly)
      login(res.data);

      navigate("/dashboard");

    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Login failed. Please try again.";

      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={{ marginBottom: 20 }}>Login</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          autoComplete="off"
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          autoComplete="current-password"
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          type="submit"
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1
          }}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={{ marginTop: 18, fontSize: 14 }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={styles.link}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f9"
  },
  card: {
    padding: 32,
    background: "white",
    borderRadius: 14,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    width: 320,
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 14,
    borderRadius: 8,
    border: "1px solid #e2e8f0",
    fontSize: 14
  },
  button: {
    width: "100%",
    padding: 12,
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600
  },
  error: {
    color: "#dc2626",
    fontSize: 14,
    marginBottom: 10
  },
  link: {
    color: "#4f46e5",
    cursor: "pointer",
    fontWeight: 600
  }
};