import {
  ComposedChart, AreaChart, Area, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine, ReferenceArea,
} from "recharts";
import { COLORS } from "../../data/fdaPipeline";
import { useDrug } from "../../context/DrugContext";
import SectionWrapper from "./SectionWrapper";
import AnimatedElement from "../shared/AnimatedElement";
import CustomTooltip from "../shared/CustomTooltip";

export default function EventStudySection() {
  const { eventData, approved } = useDrug();
  const filtered = eventData.filter(d => d.day >= -30 && d.day <= 40);
  const chartGrid = "#e5e1d8";
  const chartAxis = "#6b7280";

  return (
    <SectionWrapper
      id="event-study"
      cream
      label="EVENT STUDY"
      title="이벤트 스터디 분석"
      subtitle="FDA 승인 이벤트 전후의 비정상 수익률과 누적 비정상 수익률(CAR)을 측정합니다"
    >
      <div className="grid-2">
        <AnimatedElement stagger={1}>
          <div className="chart-card">
            <h3 className="chart-card__title">주가 vs. 기대 주가</h3>
            <ResponsiveContainer width="100%" height={320}>
              <ComposedChart data={filtered}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="day" stroke={chartAxis} fontSize={11} />
                <YAxis stroke={chartAxis} fontSize={11} domain={["auto", "auto"]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <ReferenceLine x={0} stroke={COLORS.danger} strokeDasharray="5 5" label={{ value: "FDA 결정일", position: "top", fill: COLORS.danger, fontSize: 10 }} />
                <ReferenceArea x1={-5} x2={5} fill={COLORS.danger} fillOpacity={0.04} />
                <Line type="monotone" dataKey="price" name="실제 주가" stroke={COLORS.primary} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="expectedPrice" name="기대 주가" stroke={chartAxis} strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>

        <AnimatedElement stagger={2}>
          <div className="chart-card">
            <h3 className="chart-card__title">누적 비정상 수익률 (CAR)</h3>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={filtered}>
                <defs>
                  <linearGradient id="carGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={approved ? COLORS.success : COLORS.danger} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={approved ? COLORS.success : COLORS.danger} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                <XAxis dataKey="day" stroke={chartAxis} fontSize={11} />
                <YAxis stroke={chartAxis} fontSize={11} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine x={0} stroke={COLORS.danger} strokeDasharray="5 5" />
                <ReferenceLine y={0} stroke={chartAxis} />
                <Area type="monotone" dataKey="car" name="CAR (%)" stroke={approved ? COLORS.success : COLORS.danger} fill="url(#carGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AnimatedElement>
      </div>
    </SectionWrapper>
  );
}
