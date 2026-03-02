import { COLORS } from "../../data/fdaPipeline";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";

const METHODS = [
  {
    title: "Event Study (이벤트 스터디)",
    icon: "📈",
    color: COLORS.primary,
    desc: "FDA 승인 이벤트 전후의 비정상 수익률(AR)과 누적 비정상 수익률(CAR)을 계산하여 시장 반응을 측정합니다. 사전 기간의 정상 수익률을 추정하고, 실제 수익률과의 차이로 이벤트 효과를 분리합니다.",
    formula: "AR_t = R_t - E(R_t) | CAR = Σ AR_t",
  },
  {
    title: "이중차분법 (DID)",
    icon: "⚖️",
    color: COLORS.treatment,
    desc: "FDA 승인을 받은 처치 기업과 미승인 대조 기업의 주가 변화를 비교합니다. 두 그룹 간 사전 추세의 차이를 통제하여 순수한 승인 효과를 식별합니다.",
    formula: "τ_DID = (Y_T,post - Y_T,pre) - (Y_C,post - Y_C,pre)",
  },
  {
    title: "합성통제법 (SCM)",
    icon: "🧬",
    color: COLORS.synthetic,
    desc: "여러 비교 기업의 가중 조합으로 '합성' 반사실적 주가를 구성합니다. 실제 주가와 합성 주가의 격차가 FDA 승인의 인과적 효과를 나타냅니다.",
    formula: "Gap_t = Y_t^actual - Y_t^synthetic",
  },
  {
    title: "도구변수/RDD",
    icon: "🎯",
    color: COLORS.accent,
    desc: "FDA 자문위원회 투표율 등 외생적 변수를 활용하거나, 승인 확률의 임계점(threshold) 전후의 불연속적 주가 변화를 분석합니다.",
    formula: "β_IV = Cov(Z, Y) / Cov(Z, D)",
  },
];

export default function MethodologySection() {
  return (
    <SectionWrapper
      id="methodology"
      cream
      label="METHODOLOGY"
      title="방법론 개요"
      subtitle="각 인과적 추론 기법의 핵심 원리와 FDA 승인 분석에서의 적용"
    >
      <div className="method-grid">
        {METHODS.map((m, i) => (
          <AnimatedElement key={i} stagger={i + 1}>
            <div className="method-card">
              <div className="method-card__icon">{m.icon}</div>
              <div className="method-card__title" style={{ color: m.color }}>{m.title}</div>
              <p className="method-card__desc">{m.desc}</p>
              <div className="method-card__formula">{m.formula}</div>
            </div>
          </AnimatedElement>
        ))}
      </div>
    </SectionWrapper>
  );
}
