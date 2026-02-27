// import { Outlet } from "react-router-dom";
// import Sidebar from "../components/Sidebar";
// import Topbar from "../components/Topbar";

// export default function DashboardLayout() {
//   return (
//     <div style={{ minHeight: "100vh", backgroundColor: "#f4f6f9" }}>
//       <Topbar />

//       <div style={{ display: "flex" }}>
//         <Sidebar />

//         <main style={{ flex: 1, padding: "40px",background: "#f1f5f9"}}>
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }

// import { Outlet } from "react-router-dom";
// import Sidebar from "../components/Sidebar";
// import Topbar from "../components/Topbar";

// export default function DashboardLayout() {
//   return (
//     <div style={{ minHeight: "100vh", background: "#f1f5f9" }}>
//       <Topbar />

//       <div style={{ display: "flex" }}>
//         <Sidebar />

//         <main style={{ flex: 1, padding: 30, midWidth:0, overflow:"hidden" }}>
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }





// import { Outlet } from "react-router-dom";
// import Sidebar from "../components/Sidebar";

// export default function DashboardLayout() {
//   return (
//     <div style={{ display: "flex", minHeight: "100vh" }}>
      
//       {/* Sidebar */}
//       <div style={{ width: 240 }}>
//         <Sidebar />
//       </div>

//       {/* Main Content */}
//       <div style={{ flex: 1, padding: 24, background: "#f9fafb" }}>
//         <Outlet />
//       </div>

//     </div>
//   );
// }




// import Sidebar from "../components/Sidebar";
// import Topbar from "../components/Topbar";
// import { Outlet } from "react-router-dom";

// export default function DashboardLayout() {
//   return (
//     <div style={styles.container}>
//       <Sidebar />

//       <div style={styles.content}>
//         <Topbar />

//         <div style={styles.page}>
//           <Outlet />
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     display: "flex",
//     minHeight: "100vh"
//   },

//   content: {
//     flex: 1,
//     minWidth: 0, // prevents chart width bug
//     display: "flex",
//     flexDirection: "column"
//   },

//   page: {
//     flex: 1,
//     padding: 24,
//     minWidth: 0
//   }
// };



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