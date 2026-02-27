

// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext"; 
// export default function ProtectedRoute({ children }) {
//   const { token } = useAuth();

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }


// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// export default function ProtectedRoute({ children }) {
// const { token } = useAuth();
// // Wait until token is loaded
// if (token === undefined) {
// return null;
// }
// // If definitely no token
// if (!token) {
// return <Navigate to="/login" replace />;
// }
// return children;
// }





import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}