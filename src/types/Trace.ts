// export interface Trace {
//   correlation_id: string;
//   input: string;
//   output: string;
//   input_tokens: number;
//   output_tokens: number;
//   total_tokens: number;
//   metric_name: string;
//   //metric_name: Record<string, number>;
//   reason: string;
//   score: number;
//   evaluated_at: string;      // ISO date from FastAPI
//   deployment_name: string;
//   log_timestamp: string;     // ISO date
//   evaluation_cost: number;
// }

// export interface Trace {
//   correlation_id: string;
//   input: string;
//   output: string;
//   deployment_name: string;
//   input_tokens: number;
//   output_tokens: number;
//   total_tokens: number;
//   evaluated_at: string;
//   metric_name: Record<string, number>;
// }

export type TraceRow = {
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

export type MetricDetail = {
  score: number;
  reason?: string | null;
};