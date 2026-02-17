// src/components/EvaluationChart.tsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { EvaluationTrend } from "@/services/api";

<h2 className="text-lg font-medium mb-4">
  Metric Trends Over Time
</h2>

interface Props {
  data: EvaluationTrend[];
}

const COLORS = {
  Bias: "#ef4444",
  Toxicity: "#22c55e",
  "Answer Relevancy": "#3b82f6",
};

export function EvaluationChart({ data }: Props) {
  if (!data.length) {
    return <div className="text-muted-foreground">No data available</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />

        {Object.entries(COLORS).map(([metric, color]) => (
          <Line
            key={metric}
            type="monotone"
            dataKey={metric}
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}