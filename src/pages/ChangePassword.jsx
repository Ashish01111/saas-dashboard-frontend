// import { useState } from "react";
// import api from "../api/axios";

// export default function ChangePassword() {
//   const [oldPassword, setOld] = useState("");
//   const [newPassword, setNew] = useState("");

//   const handleChange = async () => {
//     try {
//       await api.put("/me/change-password", { oldPassword, newPassword });
//       alert("Password changed!");
//       setOld("");
//       setNew("");
//     } catch (err) {
//       alert(err.response?.data?.message || "Password change failed");
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Change Password</h2>

//       <input
//         type="password"
//         placeholder="Old Password"
//         value={oldPassword}
//         onChange={(e) => setOld(e.target.value)}
//         style={{ padding: 10, width: 300, display: "block", marginBottom: 10 }}
//       />

//       <input
//         type="password"
//         placeholder="New Password"
//         value={newPassword}
//         onChange={(e) => setNew(e.target.value)}
//         style={{ padding: 10, width: 300, display: "block", marginBottom: 10 }}
//       />

//       <button onClick={handleChange} style={{ padding: 10 }}>
//         Change
//       </button>
//     </div>
//   );
// }




// import { useState } from "react";
// import api from "../api/axios";

// export default function ChangePassword() {
//   const [form, setForm] = useState({
//     currentPassword: "",
//     newPassword: ""
//   });

//   const handleChange = async () => {
//     try {
//       await api.put("/me/change-password", form);
//       alert("Password changed successfully");
//       setForm({ currentPassword: "", newPassword: "" });
//     } catch (err) {
//       alert(err.response?.data?.message || "Change failed");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1 style={styles.title}>Change Password</h1>

//       <div style={styles.card}>
//         <input
//           type="password"
//           style={styles.input}
//           value={form.currentPassword}
//           onChange={(e) =>
//             setForm({ ...form, currentPassword: e.target.value })
//           }
//           placeholder="Current Password"
//         />

//         <input
//           type="password"
//           style={styles.input}
//           value={form.newPassword}
//           onChange={(e) =>
//             setForm({ ...form, newPassword: e.target.value })
//           }
//           placeholder="New Password"
//         />

//         <button style={styles.primaryBtn} onClick={handleChange}>
//           Update Password
//         </button>
        
//       </div>
//     </div>
//   );
// }


// const styles = {
//   page: {
//     padding: "40px",
//     maxWidth: "900px",
//     margin: "0 auto"
//   },
//   title: {
//     fontSize: "28px",
//     fontWeight: 700,
//     marginBottom: "20px"
//   },
//   card: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "16px",
//     boxShadow: "0 8px 25px rgba(0,0,0,0.05)"
//   },
//   input: {
//     width: "100%",
//     padding: "10px 12px",
//     marginBottom: "16px",
//     borderRadius: "10px",
//     border: "1px solid #e2e8f0"
//   },
//   primaryBtn: {
//     padding: "10px 16px",
//     borderRadius: "10px",
//     border: "none",
//     background: "#4f46e5",
//     color: "white",
//     cursor: "pointer",
//     fontWeight: 600
//   },
//   secondaryBtn: {
//     padding: "8px 14px",
//     borderRadius: "10px",
//     border: "1px solid #e2e8f0",
//     background: "white",
//     cursor: "pointer"
//   }
// };







// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";


// export default function ChangePassword() {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     currentPassword: "",
//     newPassword: ""
//   });

//   const handleChange = async () => {
//     try {
//       await api.put("/me/change-password", form);
//       alert("Password changed successfully");
      
//       setForm({ currentPassword: "", newPassword: "" });
//     } catch (err) {
//       alert(err.response?.data?.message || "Change failed");
      
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1 style={styles.title}>Change Password</h1>

//       <div style={styles.card}>
//         <input
//           type="password"
//           style={styles.input}
//           value={form.currentPassword}
//           onChange={(e) =>
//             setForm({ ...form, currentPassword: e.target.value })
//           }
//           placeholder="Current Password"
//         />

//         <input
//           type="password"
//           style={styles.input}
//           value={form.newPassword}
//           onChange={(e) =>
//             setForm({ ...form, newPassword: e.target.value })
//           }
//           placeholder="New Password"
//         />

//         {/* 🔥 PROFESSIONAL BUTTON ROW */}
//         <div style={styles.buttonRow}>
//           <button style={styles.primaryBtn} onClick={handleChange}>
//             Update Password
//           </button>

//           <button
//             type="button"
//             onClick={() => navigate("/dashboard")}
//             style={styles.primaryBtn}
//           >
//             ← Back to Dashboard
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     padding: "40px",
//     maxWidth: "900px",
//     margin: "0 auto"
//   },
//   title: {
//     fontSize: "28px",
//     fontWeight: 700,
//     marginBottom: "20px"
//   },
//   card: {
//     background: "white",
//     padding: "30px",
//     borderRadius: "16px",
//     boxShadow: "0 8px 25px rgba(0,0,0,0.05)"
//   },
//   input: {
//     width: "100%",
//     padding: "12px 14px",
//     marginBottom: "16px",
//     borderRadius: "10px",
//     border: "1px solid #e2e8f0"
//   },
//   buttonRow: {
//     display: "flex",
//     gap: 12,
//     marginTop: 12
//   },
//   primaryBtn: {
//     padding: "10px 16px",
//     borderRadius: "10px",
//     border: "none",
//     background: "#4f46e5",
//     color: "white",
//     cursor: "pointer",
//     fontWeight: 600
//   }
// };







import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function ChangePassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    oldPassword: "",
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
          value={form.oldPassword}
          onChange={(e) =>
            setForm({ ...form, oldPassword: e.target.value })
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