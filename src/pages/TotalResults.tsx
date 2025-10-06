import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer, PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  ScatterChart, Scatter
} from "recharts";
import {
  Database, TrendingUp, CheckCircle, XCircle,
  AlertCircle, Download, Filter, Globe,
  BarChart3, Activity, ChevronDown,
  Upload, Eye, Users
} from "lucide-react";

interface ExoplanetRow {
  id: string;
  classification: string;
  radius?: number;
  koi_prad?: number;
  period?: number;
  koi_period?: number;
  koi_score?: number;
  koi_model_snr?: number;
  koi_kepmag?: number;
  koi_teq?: number;
}

// Mock data for combined results from all files
const generateCombinedMockData = (): ExoplanetRow[] => {
  const data: ExoplanetRow[] = [];
  
  // Kepler data (100 exoplanets)
  for (let i = 1; i <= 100; i++) {
    const score = Math.random();
    data.push({
      id: `kepler-${i}`,
      classification: score < 0.33 ? "False positive" : score > 0.66 ? "Confirmed" : "Candidate",
      radius: Math.random() * 15 + 0.5,
      period: Math.random() * 400 + 0.5,
      koi_score: score,
      koi_model_snr: Math.random() * 50 + 5,
      koi_kepmag: Math.random() * 5 + 10,
      koi_teq: Math.random() * 2000 + 200,
    });
  }
  
  // TESS data (138 exoplanets)
  for (let i = 1; i <= 138; i++) {
    const score = Math.random();
    data.push({
      id: `tess-${i}`,
      classification: score < 0.33 ? "False positive" : score > 0.66 ? "Confirmed" : "Candidate",
      radius: Math.random() * 12 + 0.3,
      period: Math.random() * 200 + 0.3,
      koi_score: score,
      koi_model_snr: Math.random() * 60 + 8,
      koi_kepmag: Math.random() * 4 + 8,
      koi_teq: Math.random() * 1800 + 150,
    });
  }
  
  return data;
};

// --- Helpers ---
function isFiniteNumber(val: any): val is number {
  return typeof val === "number" && Number.isFinite(val);
}
const fmtNumber = (n?: number, d: number = 2) =>
  isFiniteNumber(n) ? n.toFixed(d) : "—";

// --- Planet Details Table ---
function ResultsTable({ rows }: { rows: ExoplanetRow[] }) {
  const navigate = useNavigate();
  const list = rows.slice(0, 50);

  const getPeriod = (r: ExoplanetRow) => r.period ?? r.koi_period;
  const getRadius = (r: ExoplanetRow) => r.radius ?? r.koi_prad;
  const getConf = (r: ExoplanetRow) => r.koi_score;

  const badge = (label: ExoplanetRow["classification"]) => {
    const base = "px-2 py-1 rounded-full text-xs font-semibold border";
    if (label === "Confirmed")
      return (
        <span className={`${base} bg-emerald-500/15 text-emerald-300 border-emerald-400/30`}>
          Confirmed
        </span>
      );
    if (label === "Candidate")
      return (
        <span className={`${base} bg-cyan-500/15 text-cyan-300 border-cyan-400/30`}>
          Candidate
        </span>
      );
    if (label === "False positive")
      return (
        <span className={`${base} bg-rose-500/15 text-rose-300 border-rose-400/30`}>
          False positive
        </span>
      );
    return (
      <span className={`${base} bg-slate-500/10 text-slate-300 border-slate-400/20`}>
        {label}
      </span>
    );
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 bg-opacity-20 flex items-center justify-center">
            <Database className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="font-semibold text-cyan-200">Combined Results Table (first 50)</h3>
            <p className="text-slate-400 text-sm">Detailed view across all uploaded files</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-400/30">
            All Files Combined
          </span>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-slate-300 transition-all text-sm">
            <Filter className="w-4 h-4" />
            Filter
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-slate-300">
            <tr className="border-b border-white/10">
              <th className="text-left py-2 pr-4">ID</th>
              <th className="text-left py-2 pr-4">Source</th>
              <th className="text-left py-2 pr-4">Period (d)</th>
              <th className="text-left py-2 pr-4">Radius (R⊕)</th>
              <th className="text-left py-2 pr-4">Classification</th>
              <th className="text-left py-2 pr-4">Confidence</th>
              <th />
            </tr>
          </thead>
          <tbody className="text-slate-200/90">
            {list.map((r) => (
              <tr key={r.id} className="border-t border-white/5">
                <td className="py-3 pr-4">{r.id}</td>
                <td className="py-3 pr-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    r.id.startsWith('kepler') 
                      ? 'bg-blue-500/20 text-blue-300' 
                      : 'bg-green-500/20 text-green-300'
                  }`}>
                    {r.id.startsWith('kepler') ? 'Kepler' : 'TESS'}
                  </span>
                </td>
                <td className="py-3 pr-4">{fmtNumber(getPeriod(r), 2)}</td>
                <td className="py-3 pr-4">{fmtNumber(getRadius(r), 2)}</td>
                <td className="py-3 pr-4">{badge(r.classification)}</td>
                <td className="py-3 pr-4">
                  {isFiniteNumber(getConf(r))
                    ? `${Math.round(((getConf(r) as number) > 1 ? (getConf(r) as number) : (getConf(r) as number) * 100))}%`
                    : "—"}
                </td>
                <td className="py-3 pr-0">
                  <button
                    className="px-3 py-1.5 rounded-lg border border-cyan-400/30 text-cyan-200 hover:bg-cyan-500/10 transition-all"
                    onClick={() => navigate(`/planet/${encodeURIComponent(r.id.trim())}`)}
                  >
                    View details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function TotalResults() {
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);
  const rows = useMemo(() => generateCombinedMockData(), []);

  const handleBack = () => {
    navigate('/dashboard');
  };

  const handleUploadMore = () => {
    navigate('/upload');
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      const dataStr = JSON.stringify(rows, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `combined-exoplanet-analysis-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);
      setIsExporting(false);
    }, 1000);
  };

  const stats = useMemo(() => {
    const total = rows.length;
    const c = rows.filter((r) => r.classification === "Candidate").length;
    const fp = rows.filter((r) => r.classification === "False positive").length;
    const ok = rows.filter((r) => r.classification === "Confirmed").length;
    const avgConfidence =
      rows.reduce((sum, r) => sum + (r.koi_score ?? 0), 0) / (total || 1);
    
    // Source breakdown
    const kepler = rows.filter(r => r.id.startsWith('kepler')).length;
    const tess = rows.filter(r => r.id.startsWith('tess')).length;
    
    return { total, c, fp, ok, avgConfidence, kepler, tess };
  }, [rows]);

  const pieData = [
    { name: "Candidates", value: stats.c, color: "#06b6d4" },
    { name: "False Positives", value: stats.fp, color: "#ef4444" },
    { name: "Confirmed", value: stats.ok, color: "#10b981" },
  ];

  const sourceData = [
    { name: "Kepler", value: stats.kepler, color: "#3b82f6" },
    { name: "TESS", value: stats.tess, color: "#10b981" },
  ];

  const bins = useMemo(() => {
    const b = [
      { r: "0-2", n: 0, label: "Sub-Earth" },
      { r: "2-4", n: 0, label: "Super-Earth" },
      { r: "4-6", n: 0, label: "Mini-Neptune" },
      { r: "6-8", n: 0, label: "Neptune" },
      { r: "8-10", n: 0, label: "Sub-Jupiter" },
      { r: "10+", n: 0, label: "Jupiter+" },
    ];
    for (const x of rows) {
      const rv = x.radius ?? x.koi_prad;
      if (!isFiniteNumber(rv)) continue;
      if (rv < 2) b[0].n++;
      else if (rv < 4) b[1].n++;
      else if (rv < 6) b[2].n++;
      else if (rv < 8) b[3].n++;
      else if (rv < 10) b[4].n++;
      else b[5].n++;
    }
    return b;
  }, [rows]);

  const scatter = rows
    .map((r) => ({
      radius: r.radius ?? r.koi_prad,
      period: r.period ?? r.koi_period,
      classification: r.classification,
      source: r.id.startsWith('kepler') ? 'Kepler' : 'TESS'
    }))
    .filter((p) => isFiniteNumber(p.radius) && isFiniteNumber(p.period));

  const kpiCards = [
    {
      icon: Database,
      label: "Total Objects",
      value: stats.total,
      color: "from-blue-500 to-cyan-500",
      description: "Across all uploaded files"
    },
    {
      icon: Users,
      label: "Kepler Objects",
      value: stats.kepler,
      color: "from-blue-500 to-indigo-500",
      description: "From Kepler mission data"
    },
    {
      icon: Eye,
      label: "TESS Objects",
      value: stats.tess,
      color: "from-green-500 to-emerald-500",
      description: "From TESS mission data"
    },
    {
      icon: AlertCircle,
      label: "Candidates",
      value: stats.c,
      color: "from-cyan-500 to-teal-500",
      description: "Requiring confirmation"
    },
    {
      icon: CheckCircle,
      label: "Confirmed",
      value: stats.ok,
      color: "from-emerald-500 to-green-500",
      description: "Verified exoplanets"
    },
    {
      icon: XCircle,
      label: "False Positives",
      value: stats.fp,
      color: "from-rose-500 to-red-500",
      description: "Non-planetary signals"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <button
              onClick={handleBack}
              className="text-cyan-300 hover:text-cyan-200 transition-colors flex items-center gap-2 group mb-4"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              Back to Dashboard
            </button>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Combined Results
            </h1>
            <p className="text-slate-400">
              Complete analysis of {stats.total} objects from all uploaded datasets
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleUploadMore}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-cyan-400/30 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 transition-all"
            >
              <Upload className="w-4 h-4" />
              Upload More Files
            </button>
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 transition-all disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isExporting ? "Exporting..." : "Export All Data"}
            </button>
          </div>
        </div>

        {/* Combined Stats Banner */}
        <div className="rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-purple-200 text-lg">All Datasets Combined</h3>
                <p className="text-slate-400">Results from Kepler and TESS missions merged for comprehensive analysis</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-400">{stats.total}</div>
              <div className="text-slate-400 text-sm">Total Objects</div>
            </div>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpiCards.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div
                key={i}
                className={`rounded-2xl border border-white/10 bg-gradient-to-br ${kpi.color} bg-opacity-5 backdrop-blur-sm p-4 hover:scale-105 transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${kpi.color} bg-opacity-20 flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-slate-400 text-xs">{kpi.label}</div>
                  <div className={`text-xl font-bold bg-gradient-to-r ${kpi.color} bg-clip-text text-transparent`}>
                    {kpi.value}
                  </div>
                  <div className="text-slate-500 text-xs">{kpi.description}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Confidence Score */}
        <div className="rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 bg-opacity-20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-purple-200">Combined Model Confidence</h3>
              <p className="text-slate-400 text-sm">Average confidence across all datasets</p>
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {(stats.avgConfidence * 100).toFixed(1)}%
            </span>
            <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden mb-2">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-1000"
                style={{ width: `${stats.avgConfidence * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Classification Distribution */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 bg-opacity-20 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-cyan-200">Classification Distribution</h3>
                <p className="text-slate-400 text-sm">Across all datasets</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ name, percent }: any) =>
                      `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={{ stroke: "#94a3b8", strokeWidth: 1 }}
                  >
                    {pieData.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      borderRadius: "0.75rem",
                      color: "#e2e8f0",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Data Source Distribution */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 bg-opacity-20 flex items-center justify-center">
                <Database className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-200">Data Source Distribution</h3>
                <p className="text-slate-400 text-sm">Kepler vs TESS missions</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={sourceData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={({ name, percent }: any) =>
                      `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    labelLine={{ stroke: "#94a3b8", strokeWidth: 1 }}
                  >
                    {sourceData.map((e, i) => (
                      <Cell key={i} fill={e.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      borderRadius: "0.75rem",
                      color: "#e2e8f0",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Additional Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Radius Distribution */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 bg-opacity-20 flex items-center justify-center">
                <Globe className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-200">Radius Distribution</h3>
                <p className="text-slate-400 text-sm">Classification by size (R⊕)</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer>
                <BarChart data={bins}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="r" stroke="#cbd5e1" tick={{ fill: "#cbd5e1" }} />
                  <YAxis stroke="#cbd5e1" tick={{ fill: "#cbd5e1" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      borderRadius: "0.75rem",
                      color: "#e2e8f0",
                    }}
                  />
                  <Bar dataKey="n" fill="#60a5fa" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Scatter Plot */}
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 bg-opacity-20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-purple-200">Radius vs Orbital Period</h3>
                <p className="text-slate-400 text-sm">Correlation between size and orbit</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis
                    dataKey="radius"
                    name="Radius"
                    stroke="#cbd5e1"
                    tick={{ fill: "#cbd5e1" }}
                  />
                  <YAxis
                    dataKey="period"
                    name="Period"
                    stroke="#cbd5e1"
                    tick={{ fill: "#cbd5e1" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      border: "1px solid rgba(148, 163, 184, 0.2)",
                      borderRadius: "0.75rem",
                      color: "#e2e8f0",
                    }}
                  />
                  <Scatter
                    data={scatter.filter((s) => s.classification === "Confirmed")}
                    fill="#10b981"
                    fillOpacity={0.7}
                  />
                  <Scatter
                    data={scatter.filter((s) => s.classification === "Candidate")}
                    fill="#06b6d4"
                    fillOpacity={0.7}
                  />
                  <Scatter
                    data={scatter.filter((s) => s.classification === "False positive")}
                    fill="#ef4444"
                    fillOpacity={0.5}
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Combined Results Table */}
        <ResultsTable rows={rows} />
      </div>
    </div>
  );
}