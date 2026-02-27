// import { NavLink } from "react-router-dom";

// export default function Sidebar() {
//   let token = localStorage.getItem("token")
//   let role = ""

//   if(token){
//     const decoded = JSON.parse(atob(token.split(".")[1]))
//     role = decoded.role

//   }
//   return (
//     <div style={styles.sidebar}>
//       <h3 style={{ marginBottom: "20px" }}>Menu</h3>

//       <NavLink
//         to="/dashboard"
//         style={({ isActive }) => ({
//           ...styles.link,
//           backgroundColor: isActive ? "#4f46e5" : "transparent",
//           color: isActive ? "white" : "black"
//         })}
//       >
//         Dashboard
//       </NavLink>

//       {role === "admin" && (
//   <NavLink
//     to="/users"
//     style={({ isActive }) => ({
//       ...styles.link,
//       backgroundColor: isActive ? "#4f46e5" : "transparent",
//       color: isActive ? "white" : "black"
//     })}
//   >
//     Users
//   </NavLink>
// )}
// </div>
        
//   );
// }

// const styles = {
//   sidebar: {
//     width: "200px",
//     padding: "20px",
//     backgroundColor: "#f3f4f6",
//     minHeight: "100vh"
//   },
//   link: {
//     display: "block",
//     padding: "10px",
//     marginBottom: "10px",
//     textDecoration: "none",
//     borderRadius: "5px"
//   }
// };


// import { NavLink } from "react-router-dom";

// export default function Sidebar() {
//   const token = localStorage.getItem("token");
//   let role = "";

//   if (token) {
//     try {
//       const decoded = JSON.parse(atob(token.split(".")[1]));
//       role = decoded.role;
//     } catch (e) {
//       role = "";
//     }
//   }

//   const linkStyle = ({ isActive }) => ({
//     padding: "10px 14px",
//     borderRadius: 10,
//     marginBottom: 8,
//     display: "block",
//     textDecoration: "none",
//     fontWeight: 600,
//     background: isActive ? "#4f46e5" : "transparent",
//     color: isActive ? "white" : "#0f172a",
//     transition: "0.15s ease"
//   });

//   return (
//     <div
//       style={{
//         width: 240,
//         padding: 18,
//         background: "white",
//         borderRight: "1px solid #e2e8f0",
//         minHeight: "calc(100vh - 56px)"
//       }}
//     >
//       <div style={{ fontWeight: 800, marginBottom: 14, color: "#334155" }}>
//         Menu
//       </div>

//       <NavLink to="/dashboard" style={linkStyle}>
//         Dashboard
//       </NavLink>

//       {role === "admin" && (
//         <NavLink to="/users" style={linkStyle}>
//           Users
//         </NavLink>
//       )}
//     </div>
//   );
// }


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



// import { NavLink } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Sidebar() {
//   const { user } = useAuth();

//   return (
//     <div style={styles.sidebar}>
//       <div style={styles.menuTitle}>Menu</div>

//       <NavLink
//         to="/dashboard"
//         style={({ isActive }) => ({
//           ...styles.link,
//           ...(isActive && styles.activeLink)
//         })}
//       >
//         Dashboard
//       </NavLink>

//       {user?.role === "admin" && (
//         <NavLink
//           to="/users"
//           style={({ isActive }) => ({
//             ...styles.link,
//             ...(isActive && styles.activeLink)
//           })}
//         >
//           Users
//         </NavLink>
//       )}
//     </div>
//   );
// }

// const styles = {
//   sidebar: {
//     width: 240,
//     flexShrink: 0, // 🔥 Prevent flex collapse
//     padding: 18,
//     background: "white",
//     borderRight: "1px solid #e2e8f0",
//     minHeight: "calc(100vh - 56px)"
//   },

//   menuTitle: {
//     fontWeight: 800,
//     marginBottom: 14,
//     color: "#0f172a"
//   },

//   link: {
//     padding: "10px 14px",
//     borderRadius: 10,
//     marginBottom: 8,
//     display: "block",
//     textDecoration: "none",
//     fontWeight: 600,
//     color: "#0f172a",
//     transition: "all 0.2s ease"
//   },

//   activeLink: {
//     background: "#4f46e5",
//     color: "white"
//   }
// };