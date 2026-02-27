export default function Kpi({ title, value }) {
    return (
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          minWidth: "160px"
        }}
      >
        <div style={{ color: "#64748b", fontSize: 14 }}>
          {title}
        </div>
  
        <div
          style={{
            fontSize: 24,
            fontWeight: "bold",
            marginTop: 6
          }}
        >
          {value}
        </div>
      </div>
    );
  }