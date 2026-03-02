import { COLORS } from "../../data/fdaPipeline";

export default function DrugCard({ drug, selected, onClick }) {
  const probColor = drug.approvalProb > 0.7 ? COLORS.success : drug.approvalProb > 0.4 ? COLORS.warning : COLORS.danger;

  return (
    <div
      className={`drug-card${selected ? " drug-card--selected" : ""}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <div className="drug-card__ticker">{drug.ticker}</div>
      <div className="drug-card__name">{drug.drug}</div>
      <div className="drug-card__indication">{drug.indication} · {drug.phase}</div>
      <div className="drug-card__prob-bar">
        <div
          className="drug-card__prob-fill"
          style={{ width: `${drug.approvalProb * 100}%`, background: probColor }}
        />
      </div>
    </div>
  );
}
