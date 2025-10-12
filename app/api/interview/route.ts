import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import fs from "fs/promises";
import { tmpdir } from "os";
import path from "path";
import { createReadStream } from "fs";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    console.log("➡️ Received POST request");

    const formData = await req.formData();
    const questionAsked = formData.get("question") as string || "Tell me about yourself.";
    const file = formData.get("file") as File;
    if (!file) {
        console.error("❌ No file received");
        return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    console.log("✅ File received:", file.name);

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    
    const tmpPath = path.join(tmpdir(), `${Date.now()}.webm`);
    await fs.writeFile(tmpPath, buffer);
    console.log("✅ File written to temp path:", tmpPath);

    try {
        console.log("🎧 Transcribing...");
        const transcription = await openai.audio.transcriptions.create({
            file: createReadStream(tmpPath),
            model: "whisper-1",
        });
        console.log("✅ Transcription complete");
        const transcript = transcription.text;

        console.log("🤖 Asking GPT for feedback...");
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: `
You are a friendly career coach giving constructive feedback directly to a candidate.
Do NOT write anything other than valid JSON.
Use the following JSON structure exactly:

{
  "confidence": 0-100,
  "clarity": 0-100,
  "contentRelevance": 0-100,
  "summary": "detailed friendly coaching feedback for the candidate."
}

The candidate was asked: "${questionAsked}"
Candidate's answer: "${transcript}"

Only respond with the JSON object. Do not add any other explanations.`,
                },
            ],
        });

        console.log("✅ GPT response received");

        let feedback = {
            confidence: 0,
            clarity: 0,
            contentRelevance: 0,
            summary: "No feedback",
        };

        try {
            feedback = JSON.parse(completion.choices[0].message?.content || "{}");
        } catch (err) {
            console.warn("⚠️ Failed to parse GPT JSON:", err);
            feedback.summary = transcript;
        }

        return NextResponse.json(feedback);
    } catch (e: unknown) {
        console.error("❌ Error in handler:", e);
        if (e instanceof Error){
            return NextResponse.json({ error: e.message }, { status: 500 });
        }
    } finally {
        await fs.unlink(tmpPath).catch(() => {});
    }
}
