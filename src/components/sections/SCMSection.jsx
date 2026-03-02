import {
  ComposedChart, AreaChart, Area, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import { COLORS } from "../../data/fdaPipeline";
import { useDrug } from "../../context/DrugContext";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";
import CustomTooltip from "../shared/CustomTooltip";

export default function SCMSection() {
  const { scmData } = useDrug();
  const filtered = scmData.filter(d => d.day >= -30 && d.day <= 40);
  const chartGrid = "#e5e1d8";
  const chartAxis = "#6b7280";

  return (
    <SectionWrapper
      id="scm"
      cream
      label="SYNTHETIC CONTROL METHOD"
      title="합성통제법 (SCM) 분석"
      subtitle="여러 비교 기업의 가중 조합으로 구성된 합성 대조군과 실제 주가를 비교합니다"
    >
      <div className="grid-2">
        <AnimatedElement stagger={1}>
          <div className="chart-card">
            <h3 className="chart-card__title">실제 주가 vs. 합성 대조군</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="day" stroke={chartAxis} fontSize={11} />
                <YAxis stroke={chartAxis} fontSize={11} domain={["auto", "auto"]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine x={0} stroke={COLORS.danger} strokeDasharray="5 5" label={{ value: "FDA 결정일", position: "top", fill: COLORS.danger, fontSize: 10 }} />
                <Line type="monotone" dataKey="price" name="실제 주가" stroke={COLORS.treatment} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="syntheticPrice" name="합성 대조군" stroke={COLORS.synthetic} strokeWidth={2} strokeDasharray="6 3" dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>

        <AnimatedElement stagger={2}>
          <div className="chart-card">
            <h3 className="chart-card__title">인과적 격차 (Causal Gap)</h3>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={filtered}>
                <defs>
                  <linearGradient id="gapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.synthetic} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={COLORS.synthetic} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="day" stroke={chartAxis} fontSize={11} />
                <YAxis stroke={chartAxis} fontSize={11} unit="$" />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine x={0} stroke={COLORS.danger} strokeDasharray="5 5" />
                <ReferenceLine y={0} stroke={chartAxis} />
                <Area type="monotone" dataKey="scmGap" name="인과적 격차 ($)" stroke={COLORS.synthetic} fill="url(#gapGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
