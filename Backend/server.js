import express from "express";
import cors from "cors";
import xlsx from "xlsx";
import path from "path";
import { fileURLToPath } from "url";
import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";

console.log("🔑 GEMINI_API_KEY Loaded:", process.env.GEMINI_API_KEY ? "✅ Yes" : "❌ No");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
aa
const app = express();
const PORT = 5000;

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"]
}));
app.use(express.json());

// Load Excel data
const workbook = xlsx.readFile(path.join(__dirname, "data", "data_colleges.xlsx"));
const sheetName = workbook.SheetNames[0];
const colleges = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

app.get("/", (req, res) => {
  res.send("✅ Backend with Gemini is working!");
});

 let lastResults = []; // store last filtered colleges

app.post("/query", async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ message: "No query provided!" });

  const userQuery = query.trim().toLowerCase(); // ✅ Normalize query text
  console.log("📩 Incoming query:", userQuery);

  let model;
  try {
    model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  } catch (err) {
    console.error("❌ Could not create Gemini model:", err);
    return res.status(500).json({ message: "Failed to initialize Gemini model", error: err.message });
  }

  try {
    // ----- WRAPPER FOR GEMINI CALLS -----
    const safeGenerate = async (prompt) => {
      try {
        return await model.generateContent(prompt);
      } catch (err) {
        if (err.message.includes("Quota exceeded")) {
          console.error("⚠️ Gemini Quota Exceeded:", err.message);
          return res.status(429).json({
            message: "Daily free request limit reached for Gemini API. Please try again after some time.",
            retryAfter: err.message.match(/retry in ([\d.]+)s/i)?.[1] || null
          });
        }
        console.error("❌ Gemini API Error:", err);
        return res.status(500).json({ message: "Gemini API failed", error: err.message });
      }
    };

    // STEP 1: FOLLOW-UP DETECTION
    const followUpPrompt = `
    Does this query refer to previously discussed colleges or results (e.g., using words like "it", "them", "those")?
    Answer ONLY yes or no.
    Query: "${userQuery}"
    `;
    const followUpResp = await safeGenerate(followUpPrompt);
    if (!followUpResp || followUpResp.status) return;

    const isFollowUp = followUpResp.response.text().trim().toLowerCase() === "yes";

    if (isFollowUp && lastResults.length > 0) {
      console.log("🔄 Follow-up detected. Using lastResults:", lastResults.length);
      if (/name/i.test(userQuery)) return res.json({ reply: lastResults.map(r => r.name).join(", ") });
      if (/address/i.test(userQuery)) return res.json({ reply: lastResults.map(r => `${r.name}: ${r.address}`).join("\n") });
      if (/fees?/i.test(userQuery)) return res.json({ reply: lastResults.map(r => `${r.name}: ${r.fees}`).join("\n") });
      return res.json(lastResults);
    }

    // STEP 2: CLASSIFY QUERY
    const classResp = await safeGenerate(`
    Classify the following user query as either "college_search" or "general".
    Respond ONLY with: college_search OR general
    User Query: "${userQuery}"
    `);
    if (!classResp || classResp.status) return;

    const classification = classResp.response.text().trim().toLowerCase();
    console.log("🟢 Query classified as:", classification);

    if (classification === "general") {
      const chatResp = await safeGenerate(userQuery);
      if (!chatResp || chatResp.status) return;
      return res.json({ reply: chatResp.response.text() });
    }

    // STEP 3: EXTRACT DATA
    const extractResp = await safeGenerate(`
    You are a data extraction assistant. 
    Extract location (city/state), course/program name, and max fees from the following user query.
    Return ONLY a single valid JSON object, without any explanations, code blocks, or text.
    Schema:
    {"location": "string or null", "course": "string or null", "maxFees": number or null}
    User Query: "${userQuery}"
    `);
    if (!extractResp || extractResp.status) return;

    let rawText = extractResp.response.text();
    console.log("🟡 Raw AI extraction:", rawText);

    rawText = rawText.replace(/```json/gi, "").replace(/```/g, "").trim();
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      console.error("❌ JSON parsing failed:", rawText);
      return res.status(500).json({ message: "AI extraction returned invalid JSON" });
    }

    console.log("✅ Extracted query object:", parsed);

    // ✅ STEP 4: FILTER COLLEGES WITH NORMALIZATION
    let results = colleges.map(c => ({
      name: c["NAME OF INSTITUTE"]?.trim(),
      course: c["PROGRAMME/ COURSES"]?.trim(),
      fees: c["FEES"]?.trim(),
      address: c["ADDRESS"]?.trim(),
      website: c["WEBSITE"]?.trim()
    }));

    // Normalize all text to lowercase for comparison
    if (parsed.location) {
      const loc = parsed.location.toLowerCase();
      results = results.filter(c => c.address?.toLowerCase().includes(loc));
    }

    if (parsed.course) {
      const courseQuery = parsed.course.toLowerCase();
      // Support synonyms: bca -> bachelor of computer applications
      const normalizedCourse = courseQuery
        .replace(/\bprogram(me)?\b/g, "")
        .replace(/\bcourse(s)?\b/g, "")
        .trim();
      results = results.filter(c => c.course?.toLowerCase().includes(normalizedCourse));
    }

    if (parsed.maxFees) {
      results = results.filter(c => {
        const feeNum = parseFloat(String(c.fees).replace(/[^\d.]/g, ""));
        return !isNaN(feeNum) && feeNum <= parsed.maxFees;
      });
    }

    console.log(`📊 Found ${results.length} matching colleges`);

    if (results.length === 0) {
      return res.json({ message: `No colleges found for ${parsed.course || "your query"} in ${parsed.location || "specified location"}.` });
    }

    lastResults = results.slice(0, 5); // store first 5 for follow-ups
    res.json(lastResults);

  } catch (err) {
    console.error("❌ Fatal error in /query route:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});




app.listen(PORT, () =>
  console.log(`✅ Backend running with Gemini on http://localhost:${PORT}`)
);


