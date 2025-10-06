import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Upload from "./pages/Upload";
import Results from "./pages/Results";
import PlanetDetail from "./pages/PlanetDetail";
import FileDashboard from "./pages/FileDashboard";
import AnalyzingAnimation from "./pages/AnalyzingAnimation";
import TotalResults from "./pages/TotalResults";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<FileDashboard />} />
      <Route path="/analyzing" element={<AnalyzingAnimation />} />
      <Route path="/upload" element={<Upload />} />
      <Route path="/results" element={<Results />} />
      <Route path="/total-results" element={<TotalResults />} />
      <Route path="/planet/:id" element={<PlanetDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}