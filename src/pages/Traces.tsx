import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { getTraces } from "@/services/api";

/* =========================
   Types
========================= */

type MetricDetail = {
  score: number;
  reason?: string | null;
};

type Trace = {
  correlation_id: string;
  input: string;
  output: string;
  deployment_name: string;
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  evaluated_at: string;
  metrics: Record<string, MetricDetail>;
};

type GroupedTrace = {
  input: string;
  output: string;
  evaluated_at: string;
  rows: Trace[];
};

/* =========================
   Metric Color Logic
========================= */

function getMetricColor(metricName: string, score: number) {
  const name = metricName.toLowerCase();

  // Bias & Toxicity rules
  if (name.includes("bias") || name.includes("toxicity")) {
    if (score === 0) {
      return "bg-green-900/30 border-green-700 text-green-300";
    }
    if (score > 0 && score <= 0.5) {
      return "bg-yellow-900/30 border-yellow-700 text-yellow-300";
    }
    return "bg-red-900/30 border-red-700 text-red-300";
  }

  // Default metrics (e.g. Answer Relevancy)
  if (score >= 0.8) {
    return "bg-green-900/30 border-green-700 text-green-300";
  }
  if (score >= 0.5) {
    return "bg-yellow-900/30 border-yellow-700 text-yellow-300";
  }
  return "bg-red-900/30 border-red-700 text-red-300";
}

/* =========================
   Component
========================= */

export default function Traces() {
  const [traces, setTraces] = useState<GroupedTrace[]>([]);
  const [openPrompt, setOpenPrompt] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getTraces().then((rows: Trace[]) => {
      const map = new Map<string, GroupedTrace>();

      rows.forEach((r) => {
        if (!map.has(r.input)) {
          map.set(r.input, {
            input: r.input,
            output: r.output,
            evaluated_at: r.evaluated_at,
            rows: [],
          });
        }
        map.get(r.input)!.rows.push(r);
      });

      setTraces(Array.from(map.values()));
    });
  }, []);

  return (
    <div className="pl-72 pr-8 py-6 max-w-6xl">
      {/* Heading */}
      <h1 className="text-2xl font-semibold mb-6">All Traces</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by prompt…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full max-w-lg rounded-md bg-gray-800 border border-gray-700 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
      />

      {/* Trace List */}
      {traces
        .filter((t) =>
          t.input.toLowerCase().includes(search.toLowerCase())
        )
        .map((trace) => {
          const isOpen = openPrompt === trace.input;

          return (
            <div
              key={trace.input}
              className="mb-4 rounded-lg border border-gray-700 bg-gray-900"
            >
              {/* Prompt Row */}
              <button
                onClick={() =>
                  setOpenPrompt(isOpen ? null : trace.input)
                }
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-800"
              >
                {isOpen ? (
                  <ChevronDown className="text-gray-400" />
                ) : (
                  <ChevronRight className="text-gray-400" />
                )}
                <span className="font-medium text-sm">
                  {trace.input}
                </span>
              </button>

              {/* Expanded Content */}
              {isOpen && (
                <div className="px-6 pb-6 space-y-6">
                  {/* Output */}
                  <div>
                    <div className="text-xs text-gray-400 mb-1">
                      Output
                    </div>
                    <pre className="text-sm bg-black rounded-md p-3 whitespace-pre-wrap">
                      {trace.output}
                    </pre>
                  </div>

                  {/* Per Deployment */}
                  {trace.rows.map((r) => (
                    <div
                      key={r.correlation_id}
                      className="border-t border-gray-700 pt-4"
                    >
                      <div className="text-sm font-medium mb-2">
                        Deployment:{" "}
                        <span className="text-blue-400">
                          {r.deployment_name}
                        </span>
                      </div>

                      {/* Tokens */}
                      <div className="grid grid-cols-3 gap-4 text-xs mb-4 text-gray-300">
                        <div>Input Tokens: {r.input_tokens}</div>
                        <div>Output Tokens: {r.output_tokens}</div>
                        <div>Total Tokens: {r.total_tokens}</div>
                      </div>

                      {/* Metrics */}
                      <div>
                        <div className="text-xs text-gray-400 mb-2">
                          Metrics
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {Object.entries(r.metrics).map(
                            ([name, metric]) => (
                              <div
                                key={name}
                                className={`rounded-md border px-3 py-2 ${getMetricColor(
                                  name,
                                  metric.score
                                )}`}
                              >
                                <div className="text-xs opacity-80">
                                  {name}
                                </div>

                                <div className="text-lg font-semibold">
                                  {metric.score.toFixed(2)}
                                </div>

                                {metric.reason && (
                                  <div className="mt-1 text-xs text-gray-400">
                                    {metric.reason}
                                  </div>
                                )}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
}