// // // import { useState } from "react";
// // // import api from "../api/axios";
// // // import { useNavigate } from "react-router-dom";

// // // export default function Login() {
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [error, setError] = useState("");
// // //   const navigate = useNavigate();

// // //   const login = async () => {
// // //     try {
// // //       setError("");

// // //       if (!email || !password) {
// // //         setError("Email and Password is required");
// // //         return;
// // //       }

// // //       const res = await api.post("/auth/login", {
// // //         email,
// // //         password
// // //       });

// // //       localStorage.setItem("token", res.data.token);

// // //       navigate("/dashboard");
// // //     } catch (err) {
// // //       setError("Invalid email or password",err);
// // //     }
// // //   };

// // //   return (
// // //     <div style={styles.container}>
// // //       <div style={styles.card}>
// // //         <h2>Login</h2>

// // //         <input
// // //           type="email"
// // //           placeholder="Enter email"
// // //           value={email}
// // //           onChange={(e) => setEmail(e.target.value)}
// // //           style={styles.input}
// // //         />

// // //         <input
// // //           type="password"
// // //           placeholder="Enter password"
// // //           value={password}
// // //           onChange={(e) => setPassword(e.target.value)}
// // //           style={styles.input}
// // //         />

// // //         {error && <p style={styles.error}>{error}</p>}

// // //         {/* LOGIN BUTTON */}
// // //         <button onClick={login} style={styles.button}>
// // //           Login
// // //         </button>

// // //         {/* REGISTER LINK (SEPARATE) */}
// // //         <p style={{ marginTop: "15px", fontSize: "14px" }}>
// // //           Don't have an account?{" "}
// // //           <span
// // //             onClick={() => navigate("/register")}
// // //             style={styles.link}
// // //           >
// // //             Register
// // //           </span>
// // //         </p>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // const styles = {
// // //   container: {
// // //     height: "100vh",
// // //     display: "flex",
// // //     justifyContent: "center",
// // //     alignItems: "center",
// // //     backgroundColor: "#f4f6f9"
// // //   },
// // //   card: {
// // //     padding: "30px",
// // //     backgroundColor: "white",
// // //     borderRadius: "10px",
// // //     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// // //     width: "300px",
// // //     textAlign: "center"
// // //   },
// // //   input: {
// // //     width: "100%",
// // //     padding: "10px",
// // //     margin: "10px 0",
// // //     borderRadius: "5px",
// // //     border: "1px solid #ccc"
// // //   },
// // //   button: {
// // //     width: "100%",
// // //     padding: "10px",
// // //     backgroundColor: "#4f46e5",
// // //     color: "white",
// // //     border: "none",
// // //     borderRadius: "5px",
// // //     cursor: "pointer",
// // //     marginTop: "10px"
// // //   },
// // //   error: {
// // //     color: "red",
// // //     fontSize: "14px"
// // //   },
// // //   link: {
// // //     color: "#4f46e5",
// // //     cursor: "pointer",
// // //     fontWeight: "bold"
// // //   }
// // // };


// // import { useState } from "react";
// // import api from "../api/axios";
// // import { useNavigate } from "react-router-dom";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");
// //   const navigate = useNavigate();

// //   const login = async () => {
// //     try {
// //       setError("");

// //       // ✅ Email format validation
// //       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// //       if (!emailRegex.test(email)) {
// //         setError("Please enter a valid email address");
// //         return;
// //       }

// //       // ✅ Password required check
// //       if (!password) {
// //         setError("Password is required");
// //         return;
// //       }

// //       const res = await api.post("/auth/login", {
// //         email,
// //         password
// //       });

// //       localStorage.setItem("token", res.data.token);

// //       navigate("/dashboard");

// //     } catch (err) {
// //       setError("Invalid email or password");
// //     }
// //   };

// //   return (
// //     <div style={styles.container}>
// //       <div style={styles.card}>
// //         <h2>Login</h2>

// //         <input
// //           type="email"
// //           placeholder="Enter email"
// //           value={email}
// //           autoComplete="off"
// //           onChange={(e) => setEmail(e.target.value)}
// //           style={styles.input}
// //         />

// //         <input
// //           type="password"
// //           placeholder="Enter password"
// //           value={password}
// //           autoComplete="new-password"
// //           onChange={(e) => setPassword(e.target.value)}
// //           style={styles.input}
// //         />

// //         {error && <p style={styles.error}>{error}</p>}

// //         <button onClick={login} style={styles.button}>
// //           Login
// //         </button>

// //         <p style={{ marginTop: "15px", fontSize: "14px" }}>
// //           Don't have an account?{" "}
// //           <span
// //             onClick={() => navigate("/register")}
// //             style={styles.link}
// //           >
// //             Register
// //           </span>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // const styles = {
// //   container: {
// //     height: "100vh",
// //     display: "flex",
// //     justifyContent: "center",
// //     alignItems: "center",
// //     backgroundColor: "#f4f6f9"
// //   },
// //   card: {
// //     padding: "30px",
// //     backgroundColor: "white",
// //     borderRadius: "10px",
// //     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
// //     width: "300px",
// //     textAlign: "center"
// //   },
// //   input: {
// //     width: "100%",
// //     padding: "10px",
// //     margin: "10px 0",
// //     borderRadius: "5px",
// //     border: "1px solid #ccc"
// //   },
// //   button: {
// //     width: "100%",
// //     padding: "10px",
// //     backgroundColor: "#4f46e5",
// //     color: "white",
// //     border: "none",
// //     borderRadius: "5px",
// //     cursor: "pointer",
// //     marginTop: "10px"
// //   },
// //   error: {
// //     color: "red",
// //     fontSize: "14px"
// //   },
// //   link: {
// //     color: "#4f46e5",
// //     cursor: "pointer",
// //     fontWeight: "bold"
// //   }
// // };



// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const login = async () => {
//     try {
//       setError("");

//       // ✅ Email format validation
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//       if (!emailRegex.test(email)) {
//         setError("Please enter a valid email address");
//         return;
//       }

//       // ✅ Password required check
//       if (!password) {
//         setError("Password is required");
//         return;
//       }

//       const res = await api.post("/auth/login", {
//         email,
//         password
//       });

//       localStorage.setItem("token", res.data.token);

//       navigate("/dashboard");

//     } catch (err) {
//       setError("Invalid email or password");
//     }
//   };

//   // ✅ This handles Enter key + button submit
//   const handleSubmit = async (e) => {
//     e.preventDefault(); // prevents page refresh
//     await login();
//   };

//   return (
//     <div style={styles.container}>
//       <form onSubmit={handleSubmit} style={styles.card}>
//         <h2>Login</h2>

//         <input
//           type="email"
//           placeholder="Enter email"
//           value={email}
//           autoComplete="off"
//           onChange={(e) => setEmail(e.target.value)}
//           style={styles.input}
//         />

//         <input
//           type="password"
//           placeholder="Enter password"
//           value={password}
//           autoComplete="new-password"
//           onChange={(e) => setPassword(e.target.value)}
//           style={styles.input}
//         />

//         {error && <p style={styles.error}>{error}</p>}

//         {/* 🔥 No onClick needed now */}
//         <button type="submit" style={styles.button}>
//           Login
//         </button>

//         <p style={{ marginTop: "15px", fontSize: "14px" }}>
//           Don't have an account?{" "}
//           <span
//             onClick={() => navigate("/register")}
//             style={styles.link}
//           >
//             Register
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f4f6f9"
//   },
//   card: {
//     padding: "30px",
//     backgroundColor: "white",
//     borderRadius: "10px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//     width: "300px",
//     textAlign: "center"
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     margin: "10px 0",
//     borderRadius: "5px",
//     border: "1px solid #ccc"
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#4f46e5",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     marginTop: "10px"
//   },
//   error: {
//     color: "red",
//     fontSize: "14px"
//   },
//   link: {
//     color: "#4f46e5",
//     cursor: "pointer",
//     fontWeight: "bold"
//   }
// };



// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const login = async () => {
//     try {
//       setError("");

//       const cleanEmail = email.trim();

//       // ✅ Email format validation
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(cleanEmail)) {
//         setError("Please enter a valid email address");
//         return;
//       }

//       if (!password) {
//         setError("Password is required");
//         return;
//       }

//       setLoading(true);

//       const res = await api.post("/auth/login", {
//         email: cleanEmail,
//         password
//       });

//       localStorage.setItem("token", res.data.token);
//       navigate("/dashboard");
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         "Login failed. Please try again.";

//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     await login();
//   };

//   return (
//     <div style={styles.container}>
//       <form onSubmit={handleSubmit} style={styles.card}>
//         <h2>Login</h2>

//         <input
//           type="email"
//           placeholder="Enter email"
//           value={email}
//           autoComplete="off"
//           onChange={(e) => setEmail(e.target.value)}
//           style={styles.input}
//         />

//         <input
//           type="password"
//           placeholder="Enter password"
//           value={password}
//           autoComplete="current-password"
//           onChange={(e) => setPassword(e.target.value)}
//           style={styles.input}
//         />

//         {error && <p style={styles.error}>{error}</p>}

//         <button type="submit" style={styles.button} disabled={loading}>
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         <p style={{ marginTop: "15px", fontSize: "14px" }}>
//           Don't have an account?{" "}
//           <span onClick={() => navigate("/register")} style={styles.link}>
//             Register
//           </span>
//         </p>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f4f6f9"
//   },
//   card: {
//     padding: "30px",
//     backgroundColor: "white",
//     borderRadius: "10px",
//     boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//     width: "300px",
//     textAlign: "center"
//   },
//   input: {
//     width: "100%",
//     padding: "10px",
//     margin: "10px 0",
//     borderRadius: "5px",
//     border: "1px solid #ccc"
//   },
//   button: {
//     width: "100%",
//     padding: "10px",
//     backgroundColor: "#4f46e5",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//     cursor: "pointer",
//     marginTop: "10px",
//     opacity: 1
//   },
//   error: {
//     color: "red",
//     fontSize: "14px"
//   },
//   link: {
//     color: "#4f46e5",
//     cursor: "pointer",
//     fontWeight: "bold"
//   }
// };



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