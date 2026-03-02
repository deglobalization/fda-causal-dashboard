import {
  ComposedChart, BarChart, Bar, Line, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine,
} from "recharts";
import { COLORS } from "../../data/fdaPipeline";
import { useDrug } from "../../context/DrugContext";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";
import CustomTooltip from "../shared/CustomTooltip";

export default function DIDSection() {
  const { didData } = useDrug();
  const filtered = didData.filter(d => d.day >= -30 && d.day <= 40);
  const chartGrid = "#e5e1d8";
  const chartAxis = "#6b7280";

  return (
    <SectionWrapper
      id="did"
      label="DIFFERENCE-IN-DIFFERENCES"
      title="이중차분법 (DID) 분석"
      subtitle="FDA 승인 기업(처치군)과 비교 기업(대조군)의 주가 변화를 비교하여 순수한 승인 효과를 식별합니다"
    >
      <div className="grid-2">
        <AnimatedElement stagger={1}>
          <div className="chart-card">
            <h3 className="chart-card__title">처치군 vs. 대조군 주가 추이</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="day" stroke={chartAxis} fontSize={11} />
                <YAxis stroke={chartAxis} fontSize={11} domain={["auto", "auto"]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine x={0} stroke={COLORS.danger} strokeDasharray="5 5" label={{ value: "FDA 결정일", position: "top", fill: COLORS.danger, fontSize: 10 }} />
                <Line type="monotone" dataKey="price" name="처치군 (승인 기업)" stroke={COLORS.treatment} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="controlPrice" name="대조군 (비교 기업)" stroke={COLORS.control} strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>

        <AnimatedElement stagger={2}>
          <div className="chart-card">
            <h3 className="chart-card__title">DID 처치 효과 (τ)</h3>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={filtered.filter(d => d.day >= -5)}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="day" stroke={chartAxis} fontSize={11} />
                <YAxis stroke={chartAxis} fontSize={11} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={0} stroke={chartAxis} />
                <Bar dataKey="didEffect" name="DID 효과 ($)">
                  {filtered.filter(d => d.day >= -5).map((d, i) => (
                    <Cell key={i} fill={d.didEffect >= 0 ? COLORS.success + "cc" : COLORS.danger + "cc"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
