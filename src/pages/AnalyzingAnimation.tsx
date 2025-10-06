import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Database, TrendingUp, Brain, Sparkles, CheckCircle } from "lucide-react";

export default function AnalyzingAnimation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);

  // Obtener parámetros de navegación - solo fileName
  const { fileName } = location.state || { fileName: 'Unknown File' };

  const steps = [
    {
      icon: Database,
      text: "Loading dataset...",
      description: "Reading and parsing CSV data",
      delay: 0
    },
    {
      icon: TrendingUp,
      text: "Preprocessing light curves...", 
      description: "Normalizing and cleaning transit data",
      delay: 1500
    },
    {
      icon: Brain,
      text: "Running AI analysis...",
      description: "Applying machine learning models", 
      delay: 3000
    },
    {
      icon: Sparkles,
      text: "Classifying candidates...",
      description: "Identifying potential exoplanets",
      delay: 4500
    },
    {
      icon: CheckCircle, 
      text: "Analysis complete!",
      description: "Results ready for review",
      delay: 6000
    }
  ];

  useEffect(() => {
    const timers = steps.map((step, index) => 
      setTimeout(() => setCurrentStep(index), step.delay)
    );

    const completionTimer = setTimeout(() => {
      navigate('/results');
    }, 7000);

    return () => {
      timers.forEach(timer => clearTimeout(timer));
      clearTimeout(completionTimer);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950 text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              opacity: Math.random() * 0.5 + 0.3
            }}
          />
        ))}
      </div>

      <div className="max-w-2xl w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            {/* Animated Brain Icon with Rotation */}
            <div className="w-32 h-32 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center text-5xl relative">
              <div className="animate-spin" style={{ animationDuration: '3s' }}>
                🧠
              </div>
            </div>
            
            {/* Multiple Glow Rings */}
            <div className="absolute inset-0 bg-cyan-400 rounded-full blur-2xl -z-10 animate-pulse opacity-50" />
            <div 
              className="absolute inset-0 bg-purple-500 rounded-full blur-3xl -z-10 animate-pulse opacity-30" 
              style={{ animationDelay: '0.5s' }} 
            />
            
            {/* Orbital Particles */}
            {[0, 1, 2].map((i) => (
              <div
                key={`orbit-${i}`}
                className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                  animation: `orbit 2.4s linear infinite`,
                  animationDelay: `${i * 0.8}s`,
                  transformOrigin: '0 0'
                }}
              />
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Analyzing with AI
          </h1>
          <p className="text-slate-300 text-lg font-medium">
            {fileName}
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4 mb-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <div
                key={index}
                className={`p-5 rounded-xl border backdrop-blur-md transition-all duration-700 transform ${
                  isActive
                    ? "border-cyan-400/60 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 scale-105 shadow-lg shadow-cyan-500/30"
                    : isCompleted
                    ? "border-green-500/30 bg-green-500/10 translate-x-1"
                    : "border-white/10 bg-white/5 opacity-40"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Step Icon */}
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? "bg-gradient-to-br from-cyan-500/30 to-purple-500/30 text-cyan-300 shadow-lg shadow-cyan-500/50"
                      : isCompleted
                      ? "bg-green-500/20 text-green-400"
                      : "bg-white/5 text-slate-500"
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-7 h-7" />
                    ) : (
                      <Icon className={`w-7 h-7 ${isActive ? 'animate-pulse' : ''}`} />
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <div className={`font-semibold text-lg ${
                      isActive ? "text-white" : isCompleted ? "text-green-300" : "text-slate-400"
                    }`}>
                      {step.text}
                    </div>
                    <div className="text-sm text-slate-400 mt-1">
                      {step.description}
                    </div>
                  </div>

                  {/* Loading Animation for Active Step */}
                  {isActive && (
                    <div className="flex items-center gap-1">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((dot) => (
                          <div
                            key={dot}
                            className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                            style={{ animationDelay: `${dot * 0.15}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Checkmark animation for completed */}
                  {isCompleted && (
                    <div className="text-green-400 text-xl animate-pulse">
                      ✓
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Progress</span>
            <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full transition-all duration-700 shadow-lg shadow-cyan-500/50"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="absolute text-2xl animate-bounce opacity-60"
              style={{
                left: `${10 + i * 12}%`,
                top: `${50 + (i % 2) * 20}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: '2.5s'
              }}
            >
              {i % 3 === 0 ? '✨' : i % 3 === 1 ? '🌟' : '💫'}
            </div>
          ))}
        </div>

        <p className="text-center text-slate-300 text-sm mt-4 animate-pulse">
          Please wait while we process your data with our advanced AI models...
        </p>
      </div>

      <style>{`
        @keyframes orbit {
          from {
            transform: rotate(0deg) translateX(70px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(70px) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
}