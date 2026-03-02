import { FDA_PIPELINE, COLORS } from "../../data/fdaPipeline";
import { useDrug } from "../../context/DrugContext";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";
import MetricCard from "../shared/MetricCard";
import DrugCard from "../shared/DrugCard";

export default function OverviewSection() {
  const { selectedDrug, setSelectedDrug, drug, approved, metrics } = useDrug();

  return (
    <SectionWrapper
      id="overview"
      label="PIPELINE OVERVIEW"
      title="FDA 파이프라인 분석"
      subtitle="주요 제약사의 FDA 승인 대상 약물을 선택하여 인과적 분석 결과를 확인하세요"
    >
      <AnimatedElement>
        <div className="grid-cards" style={{ marginBottom: 48 }}>
          {FDA_PIPELINE.map((d, i) => (
            <DrugCard
              key={d.id}
              drug={d}
              selected={selectedDrug === i}
              onClick={() => setSelectedDrug(i)}
            />
          ))}
        </div>
      </AnimatedElement>

      <AnimatedElement>
        <div className="metrics-row">
          <MetricCard
            icon="🏢"
            label="기업"
            value={drug.company}
            sub={`${drug.ticker} · ${drug.indication}`}
          />
          <MetricCard
            icon="💊"
            label="약물"
            value={drug.drug}
            sub={`${drug.phase} · PDUFA: ${drug.pdufa}`}
            color={COLORS.accent}
          />
          <MetricCard
            icon="📊"
            label="이벤트 시 주가"
            value={`$${metrics.eventPrice}`}
            sub={`변화율: ${metrics.priceChange}%`}
            color={+metrics.priceChange >= 0 ? COLORS.success : COLORS.danger}
          />
          <MetricCard
            icon="🎯"
            label="승인 확률"
            value={`${(drug.approvalProb * 100).toFixed(0)}%`}
            color={drug.approvalProb > 0.65 ? COLORS.success : COLORS.warning}
          />
          <MetricCard
            icon={approved ? "✅" : "❌"}
            label="시뮬레이션 결과"
            value={approved ? "승인" : "거부"}
            color={approved ? COLORS.success : COLORS.danger}
          />
        </div>
      </AnimatedElement>
    </SectionWrapper>
  );
}
