import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar collapsed={false} onToggle={() => {}} />

      {/* 🔴 THIS WAS MISSING */}
      <main className="flex-1 p-6 bg-slate-950">
        <Outlet />
      </main>
    </div>
  );
}