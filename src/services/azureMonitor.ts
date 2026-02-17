export type AzureMetricPoint = {
  date: string;
  deployment: string;
  requests: number;
  avg_latency_ms: number;
  total_tokens: number;
};

export async function fetchAzureMetrics(days: number) {
  const res = await fetch(
    `http://localhost:8000/api/datasets/azure-monitor?days=${days}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch Azure Monitor metrics");
  }

  return res.json() as Promise<AzureMetricPoint[]>;
}