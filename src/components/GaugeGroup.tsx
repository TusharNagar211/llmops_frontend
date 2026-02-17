// src/components/GaugeGroup.tsx

interface GaugeGroupProps {
  averages: {
    bias: number;
    toxicity: number;
    answer_relevancy: number;
  };
}

function Gauge({ label, value }: { label: string; value: number }) {
  const displayValue = Number(value.toFixed(2));
  const barWidth = Math.min(value * 100, 100);

  return (
    <div className="bg-zinc-900 p-4 rounded-lg w-64">
      <div className="text-sm text-zinc-400 mb-2">{label}</div>
      <div className="text-3xl font-bold">{displayValue}</div>

      <div className="h-2 bg-zinc-700 rounded mt-2">
        <div
          className="h-2 bg-emerald-500 rounded"
          style={{ width: `${barWidth}%` }}
        />
      </div>
    </div>
  );
}

/** ✅ NAMED EXPORT */
export function GaugeGroup({ averages }: GaugeGroupProps) {
  return (
    <div className="flex gap-6 flex-wrap">
      <Gauge label="Bias" value={averages.bias} />
      <Gauge label="Toxicity" value={averages.toxicity} />
      <Gauge
        label="Answer Relevancy"
        value={averages.answer_relevancy}
      />
    </div>
  );
}