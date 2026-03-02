import {
  BarChart, Bar, ScatterChart, Scatter, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import { FDA_PIPELINE, COLORS } from "../../data/fdaPipeline";
import { seededRandom } from "../../data/causalEngine";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";

export default function RDDSection() {
  const chartGrid = "#e5e1d8";
  const chartAxis = "#6b7280";

  const probData = FDA_PIPELINE.map(d => ({
    name: d.ticker,
    company: d.company,
    drug: d.drug,
    phase: d.phase,
    prob: +(d.approvalProb * 100).toFixed(1),
    pdufa: d.pdufa,
  })).sort((a, b) => b.prob - a.prob);

  const rng = seededRandom(333);
  const rddData = Array.from({ length: 80 }, (_, i) => {
    const voteShare = 30 + i * 0.8 + (rng() - 0.5) * 5;
    const threshold = 50;
    const aboveThreshold = voteShare >= threshold;
    const stockEffect = aboveThreshold
      ? 5 + rng() * 10 + (voteShare - threshold) * 0.3
      : -2 + rng() * 4 - (threshold - voteShare) * 0.2;
    return { voteShare: +voteShare.toFixed(1), stockEffect: +stockEffect.toFixed(2), aboveThreshold };
  });

  return (
    <SectionWrapper
      id="rdd"
      label="RDD / INSTRUMENTAL VARIABLES"
      title="승인 예측 & RDD 분석"
      subtitle="FDA 파이프라인 승인 확률과 자문위원회 투표율 임계점의 불연속적 주가 변화를 분석합니다"
    >
      <div className="grid-2">
        <AnimatedElement stagger={1}>
          <div className="chart-card">
            <h3 className="chart-card__title">FDA 승인 확률 예측 (파이프라인)</h3>
            <ResponsiveContainer width="100%" height={360}>
              <BarChart data={probData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis type="number" domain={[0, 100]} stroke={chartAxis} fontSize={11} unit="%" />
                <YAxis type="category" dataKey="name" stroke={chartAxis} fontSize={11} width={55} />
                <Tooltip content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  return (
                    <div style={{ background: "#fff", border: "1px solid var(--border-main)", borderRadius: 8, padding: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
                      <div style={{ color: "var(--text-heading)", fontWeight: 700, fontSize: 13 }}>{d.company}</div>
                      <div style={{ color: "var(--text-muted)", fontSize: 11, margin: "4px 0" }}>{d.drug} · {d.phase}</div>
                      <div style={{ color: "var(--gold)", fontSize: 15, fontWeight: 700 }}>{d.prob}% 승인 확률</div>
                      <div style={{ color: "var(--text-muted)", fontSize: 11 }}>PDUFA: {d.pdufa}</div>
                    </div>
                  );
                }} />
                <Bar dataKey="prob" name="승인 확률 (%)">
                  {probData.map((d, i) => (
                    <Cell key={i} fill={d.prob > 70 ? COLORS.success : d.prob > 45 ? COLORS.warning : COLORS.danger} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>

        <AnimatedElement stagger={2}>
          <div className="chart-card">
            <h3 className="chart-card__title">RDD: 자문위 투표율 임계점 분석</h3>
            <ResponsiveContainer width="100%" height={360}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="voteShare" name="투표율" stroke={chartAxis} fontSize={11} unit="%" label={{ value: "자문위 찬성 투표율 (%)", position: "bottom", fill: chartAxis, fontSize: 11 }} />
                <YAxis dataKey="stockEffect" name="주가 효과" stroke={chartAxis} fontSize={11} unit="%" label={{ value: "주가 변화 (%)", angle: -90, position: "insideLeft", fill: chartAxis, fontSize: 11 }} />
                <Tooltip content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const d = payload[0].payload;
                  return (
                    <div style={{ background: "#fff", border: "1px solid var(--border-main)", borderRadius: 8, padding: 10, boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}>
                      <div style={{ color: "var(--text-muted)", fontSize: 11 }}>투표율: {d.voteShare}%</div>
                      <div style={{ color: d.aboveThreshold ? COLORS.success : COLORS.danger, fontWeight: 700, fontSize: 13 }}>
                        주가 효과: {d.stockEffect > 0 ? "+" : ""}{d.stockEffect}%
                      </div>
                      <div style={{ color: "var(--text-muted)", fontSize: 10 }}>
                        {d.aboveThreshold ? "임계점 초과 (승인)" : "임계점 미달 (거부)"}
                      </div>
                    </div>
                  );
                }} />
                <ReferenceLine x={50} stroke={COLORS.danger} strokeWidth={2} strokeDasharray="8 4" label={{ value: "50% 임계점", position: "top", fill: COLORS.danger, fontSize: 10 }} />
                <ReferenceLine y={0} stroke={chartAxis} strokeDasharray="3 3" />
                <Scatter data={rddData.filter(d => d.aboveThreshold)} fill={COLORS.success} fillOpacity={0.7} r={4} />
                <Scatter data={rddData.filter(d => !d.aboveThreshold)} fill={COLORS.danger} fillOpacity={0.7} r={4} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
