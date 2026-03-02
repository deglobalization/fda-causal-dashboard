export default function MetricCard({ label, value, sub, color = "var(--gold)", icon }) {
  return (
    <div className="metric-card">
      <div className="metric-card__label">
        {icon && <span style={{ fontSize: 16 }}>{icon}</span>}
        {label}
      </div>
      <div className="metric-card__value" style={{ color }}>{value}</div>
      {sub && <div className="metric-card__sub">{sub}</div>}
    </div>
  );
}
