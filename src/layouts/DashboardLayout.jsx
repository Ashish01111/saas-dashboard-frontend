

import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function DashboardLayout() {
  return (
    <div style={styles.wrapper}>
      {/* Topbar full width (above menu) */}
      <Topbar />

      {/* Below topbar: sidebar + main */}
      <div style={styles.body}>
        <Sidebar />
        <main style={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#f1f5f9" // optional light background
  },

  body: {
    display: "flex",
    minHeight: "calc(100vh - 56px)" // Topbar height is 56
  },

  main: {
    flex: 1,
    minWidth: 0, // IMPORTANT for charts/flex
    padding: 24
  }
};