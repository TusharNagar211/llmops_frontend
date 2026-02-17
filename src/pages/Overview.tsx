import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fetchAzureMetrics } from "@/services/azureMonitor";

type Metric = {
  date: string;
  deployment: string;
  requests: number;
  avg_latency_ms: number;
  total_tokens: number;
};

export default function Overview() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Metric[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchAzureMetrics(days)
      .then(setData)
      .finally(() => setLoading(false));
  }, [days]);

  const summary = useMemo(() => {
    const totalRequests = data.reduce((s, d) => s + d.requests, 0);
    const totalTokens = data.reduce((s, d) => s + d.total_tokens, 0);
    const avgLatency =
      data.length === 0
        ? 0
        : data.reduce((s, d) => s + d.avg_latency_ms, 0) / data.length;

    const deployments = new Set(data.map((d) => d.deployment));

    return {
      totalRequests,
      totalTokens,
      avgLatency: avgLatency.toFixed(1),
      deployments: deployments.size,
    };
  }, [data]);

  return (
    <div className="pl-72 pr-8 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Overview</h1>

        <select
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm"
        >
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard title="Total Requests" value={summary.totalRequests} />
        <StatCard
          title="Total Tokens"
          value={summary.totalTokens.toLocaleString()}
        />
        <StatCard
          title="Avg Latency (ms)"
          value={summary.avgLatency}
        />
        <StatCard
          title="Active Deployments"
          value={summary.deployments}
        />
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          <Chart
            title="Requests Over Time"
            data={data}
            dataKey="requests"
            color="#3b82f6"
          />

          <Chart
            title="Avg Latency Over Time (ms)"
            data={data}
            dataKey="avg_latency_ms"
            color="#f59e0b"
          />

          <div className="col-span-2">
            <Chart
              title="Tokens Over Time"
              data={data}
              dataKey="total_tokens"
              color="#10b981"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: any }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
      <div className="text-sm text-gray-400">{title}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </div>
  );
}

function Chart({
  title,
  data,
  dataKey,
  color,
}: {
  title: string;
  data: any[];
  dataKey: string;
  color: string;
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 h-72">
      <div className="text-sm text-gray-400 mb-2">{title}</div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}