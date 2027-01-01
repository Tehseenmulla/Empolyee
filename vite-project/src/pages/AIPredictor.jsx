import { useState } from "react";
import { Brain, Sparkles } from "lucide-react";

const AIPredictor = () => {
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const runPrediction = async () => {
    setLoading(true);
    setHasRun(true);
    try {
      const res = await fetch("http://localhost:8000/api/ai/predict");
      const result = await res.json();

      if (result.success) {
        setInsights(result.insights);
      } else {
        setInsights(result.message || "Prediction nahi mil paya.");
      }
    } catch (error) {
      setInsights("Backend se connect nahi ho pa raha. Server chalu hai?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Brain className="text-purple-600" size={28} />
            AI Predictor
          </h1>
          <p className="text-slate-400 mt-1">
           Based on Employees performance and data.
          </p>
        </div>

        <button
          onClick={runPrediction}
          disabled={loading}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 disabled:opacity-60 transition-colors"
        >
          <Sparkles size={18} />
          {loading ? "Analyzing..." : "Run Prediction"}
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 min-h-[200px]">
        {!hasRun && (
          <p className="text-slate-400">
            "Run Prediction" par click kariye — AI aapke employee data ka analysis karke
            attrition risk, hiring aur growth suggestions dega.
          </p>
        )}

        {loading && (
          <p className="text-slate-400">AI aapke employee data ka analysis kar raha hai...</p>
        )}

        {!loading && insights && (
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-sm">
            {insights}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIPredictor;
