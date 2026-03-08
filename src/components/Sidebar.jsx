
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 
export default function Sidebar() {
  const { user } = useAuth();

  const linkStyle = ({ isActive }) => ({
    padding: "10px 14px",
    borderRadius: 10,
    marginBottom: 8,
    display: "block",
    textDecoration: "none",
    fontWeight: 600,
    background: isActive ? "#4f46e5" : "transparent",
    color: isActive ? "white" : "#0f172a"
  });

  return (
    <div
      style={{
        width: 240,
        padding: 18,
        background: "white",
        borderRight: "1px solid #e2e8f0",
        minHeight: "calc(100vh - 56px)"
      }}
    >
      <div style={{ fontWeight: 800, marginBottom: 14 }}>
        Menu
      </div>

      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>

      {user?.role === "admin" && (
        <NavLink to="/users" style={linkStyle}>
          Users
        </NavLink>
      )}
    </div>
  );
}

