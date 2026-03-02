export default function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#ffffff",
      border: "1px solid var(--border-main)",
      borderRadius: 8,
      padding: "10px 14px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    }}>
      <div style={{ color: "var(--text-muted)", fontSize: 11, marginBottom: 6 }}>Day {label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, marginBottom: 2 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} />
          <span style={{ color: "var(--text-muted)" }}>{p.name}:</span>
          <span style={{ color: "var(--text-heading)", fontWeight: 600 }}>
            {typeof p.value === "number" ? p.value.toFixed(2) : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}
