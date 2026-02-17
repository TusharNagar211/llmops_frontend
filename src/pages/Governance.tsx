interface GovernanceEvent {
  correlation_id: string;
  input: string;
  output: string;
  deployment_name: string;
  evaluated_at: string;
  metrics: Record<string, number>;
}


import { useEffect, useState } from "react";
import {
  fetchGovernanceSummary,
  fetchGovernanceTrends,
  fetchGovernanceEvents,
} from "@/services/governance";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Governance() {
  const [summary, setSummary] = useState<any>(null);
  const [trends, setTrends] = useState<any[]>([]);
  const [events, setEvents] = useState<GovernanceEvent[]>([]);

  useEffect(() => {
    fetchGovernanceSummary().then(setSummary);
    fetchGovernanceTrends(30).then(setTrends);
    fetchGovernanceEvents().then(setEvents);
  }, []);

  return (
    <div className="pl-72 pr-8 py-6 space-y-6">
      <h1 className="text-2xl font-semibold">Governance</h1>

      {/* Summary */}
      {summary && (
        <div className="grid grid-cols-3 gap-4">
          <StatCard title="High Bias Rate" value={(summary.bias_rate * 100).toFixed(1) + "%"} />
          <StatCard title="High Toxicity Rate" value={(summary.toxicity_rate * 100).toFixed(1) + "%"} />
          <StatCard title="Low Relevancy Rate" value={(summary.low_relevancy_rate * 100).toFixed(1) + "%"} />
        </div>
      )}

      {/* Trend */}
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trends}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="bias_rate" stroke="#f43f5e" />
            <Line type="monotone" dataKey="toxicity_rate" stroke="#f59e0b" />
            <Line type="monotone" dataKey="low_relevancy_rate" stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Events */}
      <table className="w-full table-auto border-collapse text-sm">
        <thead>
          <tr>
            <th className="border px-3 py-2">Prompt</th>
            <th className="border px-3 py-2">Deployment</th>
            <th className="border px-3 py-2">Metric</th>
            <th className="border px-3 py-2">Score</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.correlation_id}>
              <td className="border px-3 py-2">{e.input}</td>
              <td className="border px-3 py-2">{e.deployment_name}</td>
              <td className="border px-3 py-2">
                {Object.keys(e.metrics).join(", ")}
              </td>
              <td className="border px-3 py-2">
                {Object.values(e.metrics).map((v) => v.toFixed(2)).join(", ")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({ title, value }: any) {
  return (
    <div className="rounded-lg bg-gray-900 p-4 border border-gray-800">
      <div className="text-sm text-gray-400">{title}</div>
      <div className="text-xl font-bold">{value}</div>
    </div>
  );
}