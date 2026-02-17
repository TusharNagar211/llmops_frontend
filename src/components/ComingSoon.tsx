import { Sparkles } from "lucide-react";

interface ComingSoonProps {
  title: string;
  description?: string;
}

export default function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="text-center max-w-xl p-10 rounded-2xl bg-slate-800/60 backdrop-blur shadow-2xl border border-slate-700">
        
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-indigo-600/20">
            <Sparkles size={40} className="text-indigo-400" />
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-4">
          {title}
        </h1>

        <p className="text-slate-400 mb-6">
          {description || "This feature is currently under development and will be available soon."}
        </p>

        <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-600 text-sm font-semibold animate-pulse">
          🚀 Coming Soon
        </div>

      </div>
    </div>
  );
}