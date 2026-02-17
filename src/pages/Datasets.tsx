import { useState } from "react";
import { useEffect } from "react";
import { fetchAzureMetrics, AzureMetricPoint } from "@/services/azureMonitor";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Datasets() {
  const [form, setForm] = useState({
    host: "",
    database: "",
    username: "",
    password: "",
    table: "",
  });

  const [status, setStatus] = useState<string | null>(null);

  function updateField(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function connect() {
    setStatus("Connecting...");

    try {
      const res = await fetch("http://localhost:8000/api/datasets/postgres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(await res.text());
      }

      setStatus("Connected successfully");
    } catch (err) {
      setStatus("Connection failed");
    }
  }

  return (
    <div className="pl-72 pr-8 py-6 max-w-xl">
      <h1 className="text-2xl font-semibold mb-6">Datasets</h1>

      <div className="rounded-lg border border-gray-700 bg-gray-900 p-6 space-y-4">
        <h2 className="text-lg font-medium">PostgreSQL</h2>

        {["host", "database", "username", "password", "table"].map((f) => (
          <input
            key={f}
            type={f === "password" ? "password" : "text"}
            placeholder={f}
            value={(form as any)[f]}
            onChange={(e) => updateField(f, e.target.value)}
            className="w-full rounded-md bg-gray-800 border border-gray-700 px-3 py-2 text-sm"
          />
        ))}

        <button
          onClick={connect}
          className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-sm font-medium"
        >
          Connect
        </button>

        {status && <div className="text-sm">{status}</div>}
      </div>
    </div>
  );
}

// import { useEffect, useState } from "react";
// import { fetchAzureMetrics, AzureMetricPoint } from "@/services/azureMonitor";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// export default function Datasets() {
//   const [days, setDays] = useState(30);
//   const [data, setData] = useState<AzureMetricPoint[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setLoading(true);
//     fetchAzureMetrics(days)
//       .then(setData)
//       .finally(() => setLoading(false));
//   }, [days]);

//   return (
//     <div className="pl-72 pr-8 py-6 space-y-6">
//       <h1 className="text-2xl font-semibold">Datasets</h1>

//       <div className="rounded-lg bg-gray-900 border border-gray-800 p-6">
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-lg font-medium">
//             Azure Monitor – OpenAI Usage
//           </h2>

//           <select
//             value={days}
//             onChange={(e) => setDays(Number(e.target.value))}
//             className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm"
//           >
//             <option value={7}>Last 7 days</option>
//             <option value={30}>Last 30 days</option>
//             <option value={90}>Last 90 days</option>
//           </select>
//         </div>

//         {loading ? (
//           <div>Loading…</div>
//         ) : (
//           <div className="space-y-6">
//             {/* Requests Chart */}
//             <div className="h-64">
//               <p className="text-sm mb-2 text-gray-400">
//                 Requests per day
//               </p>
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={data}>
//                   <XAxis dataKey="date" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line
//                     type="monotone"
//                     dataKey="requests"
//                     stroke="#3b82f6"
//                     strokeWidth={2}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>

//             {/* Latency Chart */}
//             <div className="h-64">
//               <p className="text-sm mb-2 text-gray-400">
//                 Average latency (ms)
//               </p>
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={data}>
//                   <XAxis dataKey="date" />
//                   <YAxis />
//                   <Tooltip />
//                   <Line
//                     type="monotone"
//                     dataKey="avg_latency_ms"
//                     stroke="#f59e0b"
//                     strokeWidth={2}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }