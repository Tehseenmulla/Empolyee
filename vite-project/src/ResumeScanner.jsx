import { useState } from "react";
import { ScanSearch, Upload, FileText } from "lucide-react";

const ResumeScanner = () => {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === "application/pdf") {
      setFile(selected);
      setError("");
      setSummary("");
    } else {
      setError("Sirf PDF file upload kar sakte hain");
      setFile(null);
    }
  };

  const handleScan = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setSummary("");

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("http://localhost:8000/api/ai/scan-resume", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setSummary(result.summary);
      } else {
        setError(result.message || "Scan nahi ho paya");
      }
    } catch (err) {
      setError("Backend se connect nahi ho pa raha. Server chalu hai?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <ScanSearch className="text-green-600" size={28} />
          Resume Scanner
        </h1>
        <p className="text-slate-400 mt-1">
          Resume PDF upload kariye, AI candidate ka summary aur skills nikaal dega
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Upload */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <label
            htmlFor="resume-upload"
            className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-200 rounded-xl p-10 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors"
          >
            <Upload className="text-slate-400" size={32} />
            <p className="text-slate-500 text-sm text-center">
              {file ? file.name : "Click karke PDF resume select kariye"}
            </p>
            <input
              id="resume-upload"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {error && <p className="text-sm text-rose-600 mt-3">{error}</p>}

          <button
            onClick={handleScan}
            disabled={!file || loading}
            className="w-full mt-5 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-50 transition-colors"
          >
            <ScanSearch size={18} />
            {loading ? "Scanning..." : "Scan Resume"}
          </button>
        </div>

        {/* Right: Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
            <FileText size={20} className="text-slate-400" />
            AI Summary
          </h2>

          {!summary && !loading && (
            <p className="text-slate-400 text-sm">
              Resume scan karne ke baad summary yahan dikhega
            </p>
          )}

          {loading && (
            <p className="text-slate-400 text-sm">AI resume padh raha hai...</p>
          )}

          {summary && (
            <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
              {summary}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeScanner;
