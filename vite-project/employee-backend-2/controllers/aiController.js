const Employee = require("../models/Employee");
const pdfParse = require("pdf-parse");

// POST /api/ai/ask
// Reads employee data from the database and sends it to the AI model
// so it can answer questions about employees.
exports.askAI = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ success: false, message: "Question is required" });
    }

    const employees = await Employee.find();

    const employeeSummary = employees
      .map(
        (emp) =>
          `- ${emp.name} | Department: ${emp.department} | Position: ${emp.position} | Status: ${emp.status}`
      )
      .join("\n");

    const systemPrompt = `You are the AI Assistant for an Employee Management System.
Below is the complete employee data for the company.
Answer the admin's questions based on this data — keep answers short and direct, in English.
If the answer isn't available in the data, say that the information isn't available.

Total Employees: ${employees.length}

Employee List:
${employeeSummary || "No employees have been added yet."}`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "anthropic/claude-sonnet-4.5",
        max_tokens: 300,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter API error:", data);
      return res.status(500).json({
        success: false,
        message: "Could not get a response from the AI. Please check the API key or credits.",
      });
    }

    const answer = data.choices?.[0]?.message?.content || "No answer received.";

    res.status(200).json({ success: true, answer });
  } catch (error) {
    console.error("AI Assistant error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/ai/predict
// Sends every employee's data to the AI so it can predict attrition risk
// and give hiring/promotion suggestions.
exports.predictInsights = async (req, res) => {
  try {
    const employees = await Employee.find();

    if (employees.length === 0) {
      return res.status(200).json({
        success: true,
        insights: "No employee data available to predict from yet.",
      });
    }

    const employeeSummary = employees
      .map((emp) => {
        const joinDate = new Date(emp.joiningDate);
        const monthsWithCompany = Math.floor(
          (Date.now() - joinDate.getTime()) / (1000 * 60 * 60 * 24 * 30)
        );
        return `- ${emp.name} | Department: ${emp.department} | Position: ${emp.position} | Status: ${emp.status} | ${monthsWithCompany} months with the company`;
      })
      .join("\n");

    const systemPrompt = `You are an HR AI Predictor that gives insights based on employee data.

Below is the data for all employees at the company.

Employee List:
${employeeSummary}

Based on this data, give this analysis in English, as short and clear bullet points:
1. Which employees might resign (attrition risk) — with reasoning (e.g., very new to the company so possibly unstable, or very long tenure so growth might be stalled)
2. Which departments seem to need more hiring (if any department is understaffed)
3. Any promotion or growth suggestions for specific employees, if relevant

Note: This is only a general guess based on name, department, position, and joining date — actual performance data isn't available, so clearly mention in the answer that this is just an estimate, not a guaranteed prediction.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "anthropic/claude-sonnet-4.5",
        max_tokens: 400,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: "Give the analysis of the employee data." },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter API error:", data);
      return res.status(500).json({
        success: false,
        message: "Could not get a prediction from the AI. Please check the API key or credits.",
      });
    }

    const insights = data.choices?.[0]?.message?.content || "No prediction received.";

    res.status(200).json({ success: true, insights });
  } catch (error) {
    console.error("AI Predictor error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/ai/scan-resume
// Extracts text from an uploaded PDF resume and sends it to the AI
// to get a summary and skills breakdown.
exports.scanResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "A PDF file is required" });
    }

    const parsed = await pdfParse(req.file.buffer);
    const resumeText = parsed.text;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Could not extract text from the PDF. Is it a scanned image?",
      });
    }

    const systemPrompt = `You are a Resume Scanner AI. Below is the extracted text of a resume.
Read it and produce a short, clear breakdown in English with these sections:

1. **Name** (if found)
2. **Summary** — 2-3 lines describing the candidate
3. **Key Skills** — as bullet points
4. **Experience** — years of experience, and in which field
5. **Education** — if mentioned

If any section's information isn't in the resume, write "Not available" for that section.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "anthropic/claude-sonnet-4.5",
        max_tokens: 400,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: resumeText },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter API error:", data);
      return res.status(500).json({
        success: false,
        message: "Could not get a summary from the AI. Please check the API key or credits.",
      });
    }

    const summary = data.choices?.[0]?.message?.content || "No summary received.";

    res.status(200).json({ success: true, summary });
  } catch (error) {
    console.error("Resume Scanner error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/ai/compare-resumes
// Upload 2+ resumes and the AI compares them, recommending the best candidate.
exports.compareResumes = async (req, res) => {
  try {
    const files = req.files;

    if (!files || files.length < 2) {
      return res.status(400).json({
        success: false,
        message: "At least 2 resumes are required to compare",
      });
    }

    const resumeTexts = [];
    for (let i = 0; i < files.length; i++) {
      const parsed = await pdfParse(files[i].buffer);
      resumeTexts.push({
        fileName: files[i].originalname,
        text: parsed.text,
      });
    }

    const resumesBlock = resumeTexts
      .map((r, i) => `--- Resume ${i + 1} (${r.fileName}) ---\n${r.text}\n`)
      .join("\n");

    const systemPrompt = `You are a Resume Comparison AI. Below are the resumes of ${resumeTexts.length} candidates.

${resumesBlock}

Compare all these resumes and give this in English, in a short, clear format:

1. **Quick summary of each candidate** — 1-2 lines each (name/resume number, key skills, experience)
2. **Comparison** — who leads in what (skills, experience, education, etc.)
3. **Best Candidate** — clearly state which candidate seems best overall and why (with reasoning)

Note: This is an AI estimate based on resume text only — the final hiring decision should also factor in interviews and other considerations.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "anthropic/claude-sonnet-4.5",
        max_tokens: 400,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: "Compare these resumes and tell me the best candidate." },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter API error:", data);
      return res.status(500).json({
        success: false,
        message: "Could not get a comparison from the AI. Please check the API key or credits.",
      });
    }

    const comparison = data.choices?.[0]?.message?.content || "No comparison received.";

    res.status(200).json({ success: true, comparison });
  } catch (error) {
    console.error("Resume Compare error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
