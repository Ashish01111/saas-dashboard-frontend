// import { useState, useEffect } from "react";
// import api from "../api/axios";

// export default function UpdateProfile() {
//   const [name, setName] = useState("");

//   useEffect(() => {
//     api.get("/me")
//       .then((res) => {
//         setName(res.data.user.name || "");
//       })
//       .catch(() => alert("Failed to load profile"));
//   }, []);

//   const handleUpdate = async () => {
//     try {
//       await api.put("/me", { name });
//       alert("Profile updated!");
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
//     }
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Update Profile</h2>

//       <input
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Enter name"
//         style={{ padding: 10, width: 300, display: "block", marginBottom: 10 }}
//       />

//       <button onClick={handleUpdate} style={{ padding: 10 }}>
//         Save
//       </button>
//     </div>
//   );
// }





// import { useEffect, useState } from "react";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// export default function UpdateProfile() {
//   const { user } = useAuth();

//   const [form, setForm] = useState({
//     name: "",
//     email: ""
//   });

//   useEffect(() => {
//     if (user) {
//       setForm({
//         name: user.name || "",
//         email: user.email || ""
//       });
//     }
//   }, [user]);

//   const handleUpdate = async () => {
//     try {
//       await api.put("/me", form);
//       alert("Profile updated successfully");
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1 style={styles.title}>Update Profile</h1>

//       <div style={styles.card}>
//         <input
//           style={styles.input}
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           placeholder="Full Name"
//         />

//         <input
//           style={styles.input}
//           value={form.email}
//           disabled
//         />

//         <button style={styles.primaryBtn} onClick={handleUpdate}>
//           Save Changes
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


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";


// export default function UpdateProfile() {
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   const [form, setForm] = useState({
//     name: "",
//     email: ""
//   });

//   useEffect(() => {
//     if (user) {
//       setForm({
//         name: user.name || "",
//         email: user.email || ""
//       });
//     }
//   }, [user]);

//   const handleUpdate = async () => {
//     try {
//       await api.put("/me", form);
//       alert("Profile updated successfully");
     
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
      
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <h1 style={styles.title}>Update Profile</h1>

//       <div style={styles.card}>
//         <input
//           style={styles.input}
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           placeholder="Full Name"
//         />

//         <input
//           style={styles.input}
//           value={form.email}
//           disabled
//         />

//         {/* 🔥 PROFESSIONAL BUTTON ROW */}
//         <div style={styles.buttonRow}>
//           <button style={styles.primaryBtn} onClick={handleUpdate}>
//             Save Changes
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




import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function UpdateProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || ""
      });
    }
  }, [user]);

  const handleUpdate = async () => {
    try {
      setLoading(true);

      await api.put("/me", form);

      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Update Profile</h1>

      <div style={styles.card}>
        <input
          style={styles.input}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Full Name"
        />

        <input
          style={styles.input}
          value={form.email}
          disabled
        />

        <div style={styles.buttonRow}>
          <button
            style={{
              ...styles.primaryBtn,
              opacity: loading ? 0.7 : 1
            }}
            onClick={handleUpdate}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Changes"}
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