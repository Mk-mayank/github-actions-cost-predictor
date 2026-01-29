import { useState } from "react";
import { Upload, FileCode, DollarSign, Clock, Zap, Github, Code, BarChart3, ArrowRight } from "lucide-react";
import { predictCostFromFile } from "./services/api";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handlePredict = async () => {
    if (!file) {
      setError("Please upload a YAML (.yml/.yaml) file");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const data = await predictCostFromFile(file);
      setResult(data);
    } catch (err) {
      setError(
        err?.response?.data?.detail || "Failed to predict cost. Invalid YAML?"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.name.endsWith('.yml') || droppedFile.name.endsWith('.yaml'))) {
      setFile(droppedFile);
      setError("");
    } else {
      setError("Please drop a valid YAML file (.yml or .yaml)");
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Ambient background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/20 via-black to-black pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>
      
      {/* Navbar */}
      <nav className="relative border-b border-amber-500/20 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-8 py-5 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-amber-500 blur-lg opacity-50"></div>
                <div className="relative bg-gradient-to-br from-amber-400 to-amber-600 p-2.5 rounded-xl">
                  <Zap className="w-6 h-6 text-black" strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">
                  GitHub Actions
                  <span className="text-amber-500 ml-2">Cost Predictor</span>
                </h1>
                <p className="text-xs text-gray-500 font-medium">ML-Powered Analytics</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-1">
              <a href="#" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-amber-500 hover:bg-amber-500/5 rounded-lg transition-all flex items-center gap-2">
                <Github className="w-4 h-4" />
                Repository
              </a>
              <a href="#" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-amber-500 hover:bg-amber-500/5 rounded-lg transition-all flex items-center gap-2">
                <Code className="w-4 h-4" />
                API Docs
              </a>
              <a href="#" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-amber-500 hover:bg-amber-500/5 rounded-lg transition-all flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative max-w-6xl mx-auto px-8 py-16">
        
        {/* Upload Section */}
        <div className="mb-16">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`group relative transition-all duration-500 ${
              isDragging ? 'scale-[1.02]' : ''
            }`}
          >
            {/* Glow effect */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 ${
              isDragging ? 'opacity-50' : ''
            } ${file ? 'opacity-20' : ''}`}></div>
            
            {/* Main upload box */}
            <div className={`relative bg-gradient-to-b from-gray-900 to-black border-2 rounded-3xl p-16 transition-all duration-300 ${
              isDragging 
                ? 'border-amber-500 bg-amber-500/5' 
                : file 
                ? 'border-emerald-500/50 bg-emerald-500/5'
                : 'border-gray-800 hover:border-amber-500/50'
            }`}>
              <input
                type="file"
                accept=".yml,.yaml"
                onChange={(e) => {
                  setFile(e.target.files[0]);
                  setError("");
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                id="file-upload"
              />
              
              <label htmlFor="file-upload" className="cursor-pointer">
                {file ? (
                  <div className="flex flex-col items-center animate-fadeIn">
                    <div className="relative mb-8">
                      <div className="absolute inset-0 bg-emerald-500 blur-2xl opacity-40"></div>
                      <div className="relative bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 p-8 rounded-2xl border border-emerald-500/50">
                        <FileCode className="w-20 h-20 text-emerald-400" strokeWidth={1.5} />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3">{file.name}</h3>
                    <p className="text-emerald-400 font-medium text-lg flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                      Ready for analysis
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="relative mb-8">
                      <div className="absolute inset-0 bg-amber-500 blur-2xl opacity-20"></div>
                      <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700">
                        <Upload className="w-20 h-20 text-gray-600" strokeWidth={1.5} />
                      </div>
                    </div>
                    <h3 className="text-4xl font-bold text-white mb-4 tracking-tight">
                      Drop your workflow file
                    </h3>
                    <p className="text-gray-400 text-lg mb-8">
                      or click to browse • <span className="text-amber-500">.yml</span> / <span className="text-amber-500">.yaml</span>
                    </p>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <div className="w-8 h-px bg-gray-800"></div>
                      <span>Secure & Private</span>
                      <div className="w-8 h-px bg-gray-800"></div>
                    </div>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Predict Button */}
          <button
            onClick={handlePredict}
            disabled={loading || !file}
            className="group relative w-full mt-8 overflow-hidden rounded-2xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-600"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-amber-400 opacity-0 group-active:opacity-100 transition-opacity duration-100"></div>
            
            <div className="relative px-8 py-6 flex items-center justify-center gap-3">
              {loading ? (
                <>
                  <div className="w-6 h-6 border-3 border-black/30 border-t-black rounded-full animate-spin"></div>
                  <span className="text-black font-bold text-xl tracking-tight">Analyzing workflow...</span>
                </>
              ) : (
                <>
                  <Zap className="w-6 h-6 text-black" strokeWidth={2.5} />
                  <span className="text-black font-bold text-xl tracking-tight">Predict Cost</span>
                  <ArrowRight className="w-5 h-5 text-black/70 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </div>
          </button>

          {/* Error */}
          {error && (
            <div className="mt-6 relative">
              <div className="absolute inset-0 bg-red-500 blur-xl opacity-20"></div>
              <div className="relative bg-gradient-to-r from-red-950 to-red-900 border border-red-500/50 rounded-xl p-5">
                <p className="text-red-200 font-medium text-center">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Time Card */}
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-amber-500/50 transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-amber-500 blur-lg opacity-30"></div>
                        <div className="relative bg-gradient-to-br from-amber-500 to-amber-600 p-3 rounded-xl">
                          <Clock className="w-6 h-6 text-black" strokeWidth={2.5} />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-1">Estimated Time</p>
                        <p className="text-xs text-gray-600">Workflow Duration</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-7xl font-black text-white tracking-tighter">{result.estimated_minutes}</span>
                    <span className="text-2xl font-bold text-amber-500/70">min</span>
                  </div>
                </div>
              </div>

              {/* Cost Card */}
              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-amber-500/50 transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-amber-500 blur-lg opacity-30"></div>
                        <div className="relative bg-gradient-to-br from-amber-500 to-amber-600 p-3 rounded-xl">
                          <DollarSign className="w-6 h-6 text-black" strokeWidth={2.5} />
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-1">Total Cost</p>
                        <p className="text-xs text-gray-600">USD Estimate</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-7xl font-black text-white tracking-tighter">${result.total_cost_usd}</span>
                    <span className="text-2xl font-bold text-amber-500/70">USD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Breakdown */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-3xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8">
                
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-1.5 h-12 bg-gradient-to-b from-amber-500 to-amber-600 rounded-full"></div>
                  <h2 className="text-3xl font-black text-white tracking-tight">Platform Breakdown</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  
                  {/* Linux */}
                  <div className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300"></div>
                    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300">
                      <div className="flex items-center justify-between mb-6">
                        <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-lg">
                          <span className="text-3xl">🐧</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Linux</p>
                          <p className="text-xs text-gray-600">Runner</p>
                        </div>
                      </div>
                      <p className="text-5xl font-black text-white tracking-tighter">${result.cost_breakdown.linux}</p>
                    </div>
                  </div>

                  {/* Windows */}
                  <div className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300"></div>
                    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300">
                      <div className="flex items-center justify-between mb-6">
                        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-lg">
                          <span className="text-3xl">🪟</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Windows</p>
                          <p className="text-xs text-gray-600">Runner</p>
                        </div>
                      </div>
                      <p className="text-5xl font-black text-white tracking-tighter">${result.cost_breakdown.windows}</p>
                    </div>
                  </div>

                  {/* macOS */}
                  <div className="group relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-br from-gray-500 to-slate-600 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-300"></div>
                    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-gray-500/50 transition-all duration-300">
                      <div className="flex items-center justify-between mb-6">
                        <div className="bg-gradient-to-br from-gray-500 to-slate-600 p-3 rounded-lg">
                          <span className="text-3xl">🍎</span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">macOS</p>
                          <p className="text-xs text-gray-600">Runner</p>
                        </div>
                      </div>
                      <p className="text-5xl font-black text-white tracking-tighter">${result.cost_breakdown.macos}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative border-t border-gray-900 mt-24 py-12">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Powered by Machine Learning</span>
            </div>
            <div className="text-xs text-gray-700">
              © 2024 GitHub Actions Cost Predictor
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
