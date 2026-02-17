import { useEffect, useMemo, useState } from "react";
import { fetchEvaluationTrends, EvaluationTrend } from "@/services/api";
import { EvaluationChart } from "@/components/EvaluationChart";
import { GaugeGroup } from "@/components/GaugeGroup";

const DEPLOYMENTS = ["gpt-4.5", "gpt-3.5", "gpt-5"];

function calculateAverages(data: EvaluationTrend[]) {
  if (!data.length) {
    return {
      bias: 0,
      toxicity: 0,
      answer_relevancy: 0,
    };
  }

  let bias = 0;
  let toxicity = 0;
  let answer_relevancy = 0;
  let count = 0;

  data.forEach((row) => {
    if (typeof row.Bias === "number") bias += row.Bias;
    if (typeof row.Toxicity === "number") toxicity += row.Toxicity;
    if (typeof row["Answer Relevancy"] === "number") {
      answer_relevancy += row["Answer Relevancy"];
    }
    count++;
  });

  return {
    bias: Number((bias / count).toFixed(2)),
    toxicity: Number((toxicity / count).toFixed(2)),
    answer_relevancy: Number((answer_relevancy / count).toFixed(2)),
  };
}

export default function Evaluation() {
  const [deploymentName, setDeploymentName] = useState("gpt-4.5");
  const [data, setData] = useState<EvaluationTrend[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchEvaluationTrends(deploymentName)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [deploymentName]);

  const averages = useMemo(() => calculateAverages(data), [data]);

  return (
    <div className="p-6 space-y-8 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Evaluation</h1>

        <select
          value={deploymentName}
          onChange={(e) => setDeploymentName(e.target.value)}
          className="bg-zinc-900 border border-zinc-700 rounded px-3 py-2 text-sm"
        >
          {DEPLOYMENTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Loading / Error */}
      {loading && (
        <div className="text-zinc-400">Loading evaluation metrics…</div>
      )}

      {error && <div className="text-red-500">{error}</div>}

      {!loading && !error && (
        <>
          {/* Gauge Summary */}
          <div>
            <h2 className="text-lg font-medium mb-4 text-center">
              Average Metric Scores
            </h2>
                <div className="flex justify-center">
                <GaugeGroup averages={averages} />
                </div>
          </div>

          {/* Trend Chart */}
          <div>
            <h2 className="text-lg font-medium mb-4 text-center">
              Metric Trends Over Time
            </h2>

            <div className="h-[260px] max-w-4xl mx-auto text-center">
              <EvaluationChart data={data} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}