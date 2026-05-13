import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json({ limit: "10mb" }));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/analyze", async (req, res) => {
  const { max_tokens, temperature, messages } = req.body;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        temperature: temperature ?? 0.2,
        topP: 0.8,
        maxOutputTokens: max_tokens ?? 4000,
      },
    });

    const prompt = messages?.[0]?.content || "";
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ content: [{ type: "text", text }] });
  } catch (err) {
    console.error("Gemini API error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.listen(3001, () => console.log("Backend: http://localhost:3001"));
