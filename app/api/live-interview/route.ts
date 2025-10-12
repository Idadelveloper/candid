import { NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import fs from "fs/promises";
import { tmpdir } from "os";
import path from "path";
import { createReadStream } from "fs";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
    const formData = await req.formData();
    const endInterview = formData.get("endInterview") === "true";
    const conversation = JSON.parse(formData.get("conversation") as string || "[]");
    const file = formData.get("file") as File | null;

    let transcript = "";
    const tmpPath = file ? path.join(tmpdir(), `${Date.now()}.webm`) : null;

    if (file && tmpPath) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        await fs.writeFile(tmpPath, buffer);

        // Transcribe
        const transcription = await openai.audio.transcriptions.create({
            file: createReadStream(tmpPath),
            model: "whisper-1",
        });
        transcript = transcription.text;
        await fs.unlink(tmpPath).catch(() => {});
    }

    if (transcript) conversation.push({ role: "user", text: transcript });

    try {
        let prompt = "";
        if (endInterview) {
            // End of interview: score user
            prompt = `You are a career coach. The interview conversation so far is: ${JSON.stringify(
                conversation
            )}.
Provide JSON scores for confidence, clarity, contentRelevance (0-100 each) and a friendly summary of improvement points.`;
        } else {
            // Continue interview: generate next question / follow-up
            prompt = `You are a friendly mock interviewer. The conversation so far is: ${JSON.stringify(
                conversation
            )}.
Generate a natural next question, as in a real interview, or constructive feedback in conversational tone.`;
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
        });

        const aiText = completion.choices[0].message?.content || "";

        if (endInterview) {
            let scores = {
                confidence: 0,
                clarity: 0,
                contentRelevance: 0,
                summary: "No feedback",
            };
            try {
                scores = JSON.parse(aiText);
            } catch {
                scores.summary = aiText;
            }
            return NextResponse.json({ scores });
        }

        // Generate TTS audio
        const speech = await openai.audio.speech.create({
            model: "gpt-4o-mini-tts",
            voice: "alloy",
            input: aiText,
        });
        const audioBuffer = Buffer.from(await speech.arrayBuffer());
        const base64Audio = `data:audio/mp3;base64,${audioBuffer.toString("base64")}`;

        return NextResponse.json({ nextQuestion: aiText, audioUrl: base64Audio, userTranscript: transcript });
    } catch (err: unknown) {
        console.error("Interview error:", err);
        if (err instanceof Error){
            return NextResponse.json({ error: err.message }, { status: 500 });
        }
    }
}
