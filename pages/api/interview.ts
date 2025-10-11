// pages/api/interview.ts
import type { NextApiRequest, NextApiResponse } from "next";

type FeedbackResponse = {
  confidence?: number;
  clarity?: number;
  content?: number;
  summary?: string;
  raw?: string;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { transcript } = req.body ?? {};

  if (!transcript || typeof transcript !== "string") {
    return res.status(400).json({ error: "Transcript (string) is required in the request body." });
  }

  // Ensure you have set NEXT_PUBLIC or server env variable OPENAI_API_KEY in .env.local (see below)
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ error: "OpenAI API key not set on server (process.env.OPENAI_API_KEY)." });
  }

  try {
    const prompt = `
You are an objective hiring assistant. Rate the following candidate response (Transcript) in three categories on a scale of 0-100:
- Confidence
- Clarity
- Content relevance

Return a JSON object only with keys: confidence, clarity, content, and a one-sentence summary under "summary".

Transcript:
${transcript}
`;

    // Call OpenAI Chat Completions REST API
    const apiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini", // you can change to a different model if needed
        messages: [{ role: "user", content: prompt }],
        temperature: 0.0,
        max_tokens: 400,
      }),
    });

    if (!apiRes.ok) {
      const txt = await apiRes.text();
      console.error("OpenAI API error:", apiRes.status, txt);
      return res.status(502).json({ error: "OpenAI API error", details: txt });
    }

    const data = await apiRes.json();

    // The assistant's reply text:
    const assistantText = data?.choices?.[0]?.message?.content ?? "";

    // Try to parse JSON from assistant if it returned JSON-like text.
    // If the assistant returned plain text, return it in `raw`.
    let parsed: FeedbackResponse = { raw: assistantText };

    // Attempt to extract numeric scores (best-effort)
    try {
      // If assistant returned JSON string, parse it
      const maybeJsonStart = assistantText.indexOf("{");
      const maybeJson = maybeJsonStart >= 0 ? assistantText.slice(maybeJsonStart) : assistantText;
      const obj = JSON.parse(maybeJson);
      // only pick expected fields
      parsed = {
        confidence: typeof obj.confidence === "number" ? obj.confidence : undefined,
        clarity: typeof obj.clarity === "number" ? obj.clarity : undefined,
        content: typeof obj.content === "number" ? obj.content : undefined,
        summary: typeof obj.summary === "string" ? obj.summary : undefined,
        raw: assistantText,
      };
    } catch (err) {
      // If parsing fails, fallback to returning  raw text
      parsed = { raw: assistantText };
    }

    return res.status(200).json({ feedback: parsed });
  } catch (error) {
    console.error("Unexpected error in /api/interview:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
