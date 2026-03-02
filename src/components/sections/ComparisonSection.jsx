import { COLORS } from "../../data/fdaPipeline";
import { useDrug } from "../../context/DrugContext";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";

export default function ComparisonSection() {
  const { drug, approved, metrics } = useDrug();

  const compData = [
    { method: "Event Study", effect: metrics.maxCAR, reliability: 78, dataReq: "중", reqColor: COLORS.warning, assumption: "시장 효율성" },
    { method: "DID", effect: Math.abs(+metrics.avgDID).toFixed(2), reliability: 85, dataReq: "중-고", reqColor: COLORS.warning, assumption: "평행추세" },
    { method: "SCM", effect: metrics.scmMaxGap, reliability: 82, dataReq: "고", reqColor: COLORS.danger, assumption: "볼록 가중합" },
    { method: "IV/RDD", effect: "N/A", reliability: 90, dataReq: "고", reqColor: COLORS.danger, assumption: "외생성/연속성" },
  ];

  return (
    <SectionWrapper
      id="comparison"
      label="COMPARISON"
      title="종합 비교 분석"
      subtitle="네 가지 인과적 추론 기법의 결과를 종합하여 강건성을 평가합니다"
    >
      <AnimatedElement>
        <div className="chart-card">
          <h3 className="chart-card__title">인과적 추론 기법 비교 요약</h3>
          <div style={{ overflowX: "auto" }}>
            <table className="comparison-table">
              <thead>
                <tr>
                  {["기법", "추정 효과", "내적 타당성", "데이터 요구", "핵심 가정"].map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compData.map((r, i) => (
                  <tr key={i}>
                    <td>{r.method}</td>
                    <td style={{ color: COLORS.accent, fontFamily: "'SF Mono', Monaco, monospace", fontSize: 14, fontWeight: 700 }}>{r.effect}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="reliability-bar">
                          <div className="reliability-bar__fill" style={{ width: `${r.reliability}%`, background: r.reliability > 85 ? COLORS.success : COLORS.warning }} />
                        </div>
                        <span style={{ color: "var(--text-muted)", fontSize: 11 }}>{r.reliability}%</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ background: r.reqColor + "18", color: r.reqColor }}>{r.dataReq}</span>
                    </td>
                    <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{r.assumption}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="interpretation-box">
            <div className="interpretation-box__title">
              <span>💡</span> 종합 해석
            </div>
            <p className="interpretation-box__text">
              {drug.company}의 {drug.drug} ({drug.indication})에 대해 시뮬레이션된 FDA 결정은
              <span style={{ color: approved ? COLORS.success : COLORS.danger, fontWeight: 700 }}> {approved ? "승인" : "거부"}</span>으로 나타났습니다.
              Event Study 기준 최대 CAR은 {metrics.maxCAR}%이며, DID 평균 처치효과는 ${metrics.avgDID},
              SCM 최대 격차는 ${metrics.scmMaxGap}입니다.
              복수의 기법이 일관된 방향의 효과를 보일 때 인과적 추론의 강건성(robustness)이 높아집니다.
              실제 적용 시에는 각 기법의 핵심 가정 충족 여부를 반드시 검증해야 합니다.
            </p>
          </div>
        </div>
      </AnimatedElement>
    </SectionWrapper>
  );
}
