import { TraceRow } from "@/types/Trace";


export async function getTraces(): Promise<TraceRow[]> {
  const res = await fetch("http://localhost:8000/api/traces");
  return res.json();
}

export interface EvaluationTrend {
  date: string;
  [metric: string]: number | string;
}

const BASE_URL = "http://localhost:8000/api";

export async function fetchEvaluationTrends(
  deploymentName: string
): Promise<EvaluationTrend[]> {
  const res = await fetch(
    `${BASE_URL}/metrics/trends?deployment_name=${deploymentName}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch evaluation trends");
  }

  return res.json();
}

export async function fetchDeployments(): Promise<string[]> {
  const res = await fetch("http://localhost:8000/api/deployments");
  if (!res.ok) throw new Error("Failed to fetch deployments");
  return res.json();
}