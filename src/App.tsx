import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Overview from "@/pages/Overview";
import Traces from "@/pages/Traces";
import Evaluation from "@/pages/Evaluation";
import Datasets from "@/pages/Datasets";
import Governance from "@/pages/Governance";
import Playground from "./pages/Playground";
import AIAgents from "./pages/AIAgents";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/traces" element={<Traces />} />
          <Route path="/evaluation" element={<Evaluation />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/datasets" element={<Datasets />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/ai-agents" element={<AIAgents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}