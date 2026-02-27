// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const [form, setForm] = useState({
//     name: "",          // ✅ FIXED (was username)
//     email: "",
//     password: "",
//     role: "user",
//     tenantId: ""
//   });

//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const register = async () => {
//     try {
//       setError("");

//       await api.post("/auth/register", form);

//       alert("User registered successfully!");
//       navigate("/login");

//     } catch (err) {
//       if (err.response) {
//         setError(err.response.data.message);
//       } else {
//         setError("Server not reachable");
//       }
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h2>Register</h2>

//         {/* ✅ FIXED: name instead of username */}
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={form.name}
//           onChange={handleChange}
//           style={styles.input}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           style={styles.input}
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           style={styles.input}
//           required
//         />

//         <input
//           type="text"
//           name="tenantId"
//           placeholder="Tenant ID"
//           value={form.tenantId}
//           onChange={handleChange}
//           style={styles.input}
//         />

//         <select
//           name="role"
//           value={form.role}
//           onChange={handleChange}
//           style={styles.input}
//         >
//           <option value="user">User</option>
//           <option value="admin">Admin</option>
//         </select>

//         {error && <p style={styles.error}>{error}</p>}

//         <button onClick={register} style={styles.button}>
//           Register
//         </button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "#f5f5f5"
//   },
//   card: {
//     padding: "30px",
//     width: "300px",
//     background: "white",
//     borderRadius: "10px",
//     boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     marginBottom: "10px"
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     cursor: "pointer"
//   },
//   error: {
//     color: "red",
//     fontSize: "14px"
//   }
// };

import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    tenantId: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const register = async () => {
    try {
      setError("");

      // Basic validation
      if (!form.name || !form.email || !form.password || !form.tenantId) {
        setError("All fields are required");
        return;
      }

      await api.post("/auth/register", form);

      alert("User registered successfully!");
      navigate("/login");

    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError("Server not reachable");
      }
    }
  };

  // ✅ Proper submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();  // prevent page reload
    await register();
  };

  return (
    <div style={styles.container}>
      {/* ✅ Converted to FORM */}
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2>Register</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name || ""}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email || ""}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password || ""}
          onChange={handleChange}
          style={styles.input}
          required
        />

        {/* ✅ Tenant ID Required */}
        <input
          type="text"
          name="tenantId"
          placeholder="Tenant ID"
          value={form.tenantId || ""}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <select
          name="role"
          value={form.role || "user"}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        {error && <p style={styles.error}>{error}</p>}

        {/* ✅ Submit button instead of onClick */}
        <button type="submit" style={styles.button}>
          Register
        </button>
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
    background: "#f5f5f5"
  },
  card: {
    padding: "30px",
    width: "320px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  error: {
    color: "red",
    fontSize: "14px"
  }
};
