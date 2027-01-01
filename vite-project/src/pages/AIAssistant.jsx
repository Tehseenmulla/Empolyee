import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, FileStack, Upload, X } from "lucide-react";

const AIAssistant = () => {
  const [activeTab, setActiveTab] = useState("chat");

  // ---- Chat state ----
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! Ask me Anything according to your query.",
    },
  ]);
  const [input, setInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const question = input.trim();
    if (!question || chatLoading) return;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setChatLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const result = await res.json();

      const answerText = result.success
        ? result.answer
        : result.message || "something went wrong.";

      setMessages((prev) => [...prev, { role: "assistant", text: answerText }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Backend se connect nahi ho pa raha. Server chalu hai?" },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // ---- Resume compare state ----
  const [resumeFiles, setResumeFiles] = useState([]);
  const [compareLoading, setCompareLoading] = useState(false);
  const [comparison, setComparison] = useState("");
  const [compareError, setCompareError] = useState("");

  const handleFilesChange = (e) => {
    const selected = Array.from(e.target.files);
    const pdfsOnly = selected.filter((f) => f.type === "application/pdf");

    if (pdfsOnly.length !== selected.length) {
      setCompareError("only PDF files are allowed");
    } else {
      setCompareError("");
    }

    setResumeFiles((prev) => [...prev, ...pdfsOnly].slice(0, 10));
    setComparison("");
  };

  const removeFile = (index) => {
    setResumeFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCompare = async () => {
    if (resumeFiles.length < 2) {
      setCompareError("for Comparing plz upload min 2 files");
      return;
    }

    setCompareLoading(true);
    setCompareError("");
    setComparison("");

    try {
      const formData = new FormData();
      resumeFiles.forEach((file) => formData.append("resumes", file));

      const res = await fetch("http://localhost:8000/api/ai/compare-resumes", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (result.success) {
        setComparison(result.comparison);
      } else {
        setCompareError(result.message || "Comparison nahi ho paya");
      }
    } catch (error) {
      setCompareError("Backend se connect nahi ho pa raha. Server chalu hai?");
    } finally {
      setCompareLoading(false);
    }
  };

  return (
    <div className="animate-fade-in flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Bot className="text-indigo-600" size={28} />
          AI Assistant
        </h1>
        <p className="text-slate-400 mt-1">
         Ask Anything about Employee Data
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveTab("chat")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            activeTab === "chat"
              ? "bg-indigo-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          Chat
        </button>
        <button
          onClick={() => setActiveTab("compare")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            activeTab === "compare"
              ? "bg-indigo-600 text-white"
              : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
          }`}
        >
          Compare Resumes
        </button>
      </div>

      {/* ---- Chat Tab ---- */}
      {activeTab === "chat" && (
        <>
          <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === "user"
                      ? "bg-slate-200 text-slate-600"
                      : "bg-indigo-50 text-indigo-600"
                  }`}
                >
                  {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-50 text-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {chatLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                  <Bot size={16} />
                </div>
                <div className="rounded-2xl px-4 py-3 text-sm bg-slate-50 text-slate-400">
                  Soch raha hoon...
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type Anything here..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSend}
              disabled={chatLoading || !input.trim()}
              className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </>
      )}

      {/* ---- Compare Resumes Tab ---- */}
      {activeTab === "compare" && (
        <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6">
          <label
            htmlFor="resume-multi-upload"
            className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-200 rounded-xl p-8 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors"
          >
            <Upload className="text-slate-400" size={28} />
            <p className="text-slate-500 text-sm text-center">
             select files according to your need (max-10)
            </p>
            <input
              id="resume-multi-upload"
              type="file"
              accept="application/pdf"
              multiple
              onChange={handleFilesChange}
              className="hidden"
            />
          </label>

          {resumeFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              {resumeFiles.map((file, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-2"
                >
                  <span className="text-sm text-slate-600 truncate">{file.name}</span>
                  <button
                    onClick={() => removeFile(i)}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {compareError && <p className="text-sm text-rose-600 mt-3">{compareError}</p>}

          <button
            onClick={handleCompare}
            disabled={resumeFiles.length < 2 || compareLoading}
            className="w-full mt-5 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            <FileStack size={18} />
            {compareLoading ? "Comparing..." : "Compare Resumes"}
          </button>

          {comparison && (
            <div className="mt-6 pt-6 border-t border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                Comparison Result
              </h2>
              <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                {comparison}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
