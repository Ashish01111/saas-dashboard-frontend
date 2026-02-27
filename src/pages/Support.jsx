// import { useNavigate } from "react-router-dom";

// export default function Support() {
//   const navigate = useNavigate();

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.heading}>Support</h2>

//       <div style={styles.card}>
//         <p><b>Email:</b> ashishvalvi99@gmail.com</p>
//         <p><b>phone:</b> 9604375896</p>
//         <p><b>Response Time:</b> Within 6 hours</p>

//         <button
//           onClick={() => navigate("/dashboard")}
//           style={styles.backBtn}
//         >
//           ← Back to Dashboard
//         </button>
//       </div>
//     </div>
//   );
// }






import { useNavigate } from "react-router-dom";

export default function Support() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Support</h1>

      <div style={styles.card}>
        <p><b>Email:</b> ashishvalvi99@gmail.com</p>
        <p><b>Phone:</b> 9604375896</p>
        <p><b>Response Time:</b> Within 6 hours</p>

        <div style={{ marginTop: 20 }}>
          <button
            style={styles.primaryBtn}
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  primaryBtn: {
    padding: "10px 14px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
  },
  container: {
    padding: 30
  },
  heading: {
    marginBottom: 20
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    maxWidth: 400
  },
  backBtn: {
    marginTop: 15,
    padding: "8px 14px",
    borderRadius: 6,
    border: "none",
    background: "#4f46e5",
    color: "#fff",
    cursor: "pointer"
  }
};

 
  