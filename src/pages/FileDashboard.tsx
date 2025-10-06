import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, BarChart3, Eye, Brain, FileText, Calendar, Users, Database, LogOut } from "lucide-react";

interface UploadedFile {
  id: string;
  fileName: string;
  uploadDate: string;
  candidateCount: number;
  status: 'completed' | 'processing' | 'pending' | 'error';
  size: string;
}

export default function FileDashboard() {
  const navigate = useNavigate();
  const [files] = useState<UploadedFile[]>([
    {
      id: "1",
      fileName: "kepler_q1_q17_data.csv",
      uploadDate: "2024-01-15",
      candidateCount: 156,
      status: 'completed',
      size: "2.4 MB"
    },
    {
      id: "2", 
      fileName: "tess_sector_41.csv",
      uploadDate: "2024-01-14",
      candidateCount: 89,
      status: 'completed', 
      size: "1.8 MB"
    },
    {
      id: "3",
      fileName: "kepler_dr25_full.csv", 
      uploadDate: "2024-01-13",
      candidateCount: 234,
      status: 'processing',
      size: "4.2 MB"
    },
    {
      id: "4",
      fileName: "tess_sector_42.csv",
      uploadDate: "2024-01-12", 
      candidateCount: 0,
      status: 'pending',
      size: "1.5 MB"
    },
    {
      id: "5",
      fileName: "kepler_confirmed.csv",
      uploadDate: "2024-01-11",
      candidateCount: 45,
      status: 'completed',
      size: "0.8 MB"
    },
    {
      id: "6",
      fileName: "corrupted_data.csv",
      uploadDate: "2024-01-10",
      candidateCount: 0,
      status: 'error',
      size: "1.2 MB"
    }
  ]);

  const getStatusBadge = (status: UploadedFile['status']) => {
    const base = "px-2 py-1 rounded-full text-xs font-semibold border";
    switch (status) {
      case 'completed':
        return <span className={`${base} bg-green-500/20 text-green-300 border-green-400/30`}>Completed</span>;
      case 'processing':
        return <span className={`${base} bg-blue-500/20 text-blue-300 border-blue-400/30`}>Processing</span>;
      case 'pending':
        return <span className={`${base} bg-yellow-500/20 text-yellow-300 border-yellow-400/30`}>Pending</span>;
      case 'error':
        return <span className={`${base} bg-red-500/20 text-red-300 border-red-400/30`}>Error</span>;
    }
  };

  const handleAnalyse = (fileId: string, fileName: string) => {
    navigate('/analyzing', { state: { fileId, fileName } });
  };

  const handleUploadMore = () => {
    navigate('/upload');
  };

  const handleViewAllResults = () => {
    navigate('/total-results');
  };

  const handleLogout = () => {
    navigate('/');
  };

  const totalCandidates = files.reduce((sum, file) => sum + file.candidateCount, 0);
  const completedFiles = files.filter(f => f.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              File Dashboard
            </h1>
            <p className="text-slate-400 mt-2">Manage and analyze your exoplanet datasets</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleViewAllResults}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-purple-400/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-200 transition-all"
            >
              <Eye className="w-4 h-4" />
              View All Results
            </button>
            <button
              onClick={handleUploadMore}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold transition-all"
            >
              <Upload className="w-4 h-4" />
              Upload New File
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="rounded-2xl border border-cyan-400/30 bg-cyan-500/10 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                <Database className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <div className="text-slate-400 text-sm">Total Files</div>
                <div className="text-2xl font-bold text-cyan-400">{files.length}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-green-400/30 bg-green-500/10 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <div className="text-slate-400 text-sm">Completed Analysis</div>
                <div className="text-2xl font-bold text-green-400">{completedFiles}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <div className="text-slate-400 text-sm">Total Candidates</div>
                <div className="text-2xl font-bold text-blue-400">{totalCandidates}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-400/30 bg-purple-500/10 backdrop-blur-sm p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <div className="text-slate-400 text-sm">Last Upload</div>
                <div className="text-2xl font-bold text-purple-400">
                  {new Date(files[0].uploadDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Files Table */}
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-cyan-200">Your Uploaded Files</h2>
              <p className="text-slate-400 text-sm">Select a file to analyze with AI</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-300 border-b border-white/10">
                <tr>
                  <th className="text-left py-3 px-4">File Name</th>
                  <th className="text-left py-3 px-4">Upload Date</th>
                  <th className="text-left py-3 px-4">Size</th>
                  <th className="text-left py-3 px-4">Candidates</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="text-slate-200">
                {files.map((file) => (
                  <tr key={file.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span className="font-medium">{file.fileName}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {new Date(file.uploadDate).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4">{file.size}</td>
                    <td className="py-4 px-4">
                      {file.candidateCount > 0 ? (
                        <span className="text-cyan-400 font-semibold">{file.candidateCount}</span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      {getStatusBadge(file.status)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        {file.status === 'completed' && (
                          <button
                            onClick={() => handleAnalyse(file.id, file.fileName)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white text-sm font-medium transition-all"
                          >
                            <Brain className="w-3 h-3" />
                            Analyse
                          </button>
                        )}
                        {file.status === 'processing' && (
                          <button
                            disabled
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-600 text-slate-400 text-sm font-medium cursor-not-allowed"
                          >
                            <div className="w-3 h-3 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                            Processing...
                          </button>
                        )}
                        {file.status === 'pending' && (
                          <button
                            disabled
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-500/20 text-yellow-300 text-sm font-medium cursor-not-allowed"
                          >
                            In Queue
                          </button>
                        )}
                        {file.status === 'error' && (
                          <button
                            onClick={handleUploadMore}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 text-sm font-medium transition-all"
                          >
                            Re-upload
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {files.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-300 mb-2">No files uploaded yet</h3>
              <p className="text-slate-400 mb-6">Upload your first CSV file to start analyzing exoplanet data</p>
              <button
                onClick={handleUploadMore}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all"
              >
                Upload Your First File
              </button>
            </div>
          )}
        </div>

        {/* Quick Actions Footer */}
        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-slate-400 hover:text-slate-300 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Back to Landing
          </button>
          <div className="text-slate-400 text-sm">
            Need help? Check out our documentation
          </div>
        </div>
      </div>
    </div>
  );
}