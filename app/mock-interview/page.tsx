"use client";

import { useState } from "react";
import InterviewFeedback from "../components/InterviewFeedback";

export default function MockInterviewPage() {
    const questions = [
        "Tell me about a time you solved a difficult problem at work.",
        "How do you handle tight deadlines?",
        "Describe a situation where you disagreed with a teammate and how you resolved it.",
    ];

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [recording, setRecording] = useState(false);
    const [recorder, setRecorder] = useState<MediaRecorder | null>(null);
    const [chunks, setChunks] = useState<BlobPart[]>([]);
    const [feedback, setFeedback] = useState<any>(null);

    const startRecording = async () => {
        if (recording) return; // prevent double start
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const r = new MediaRecorder(stream);
        const c: BlobPart[] = [];
        r.ondataavailable = (e) => c.push(e.data);
        r.onstop = () => setChunks(c);
        r.start();
        setRecorder(r);
        setRecording(true);
    };

    const stopRecording = () => {
        recorder?.stop();
        setRecording(false);
    };

    const submitAudio = async () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        const formData = new FormData();
        formData.append("file", blob, "answer.webm");
        formData.append("question", questions[currentQuestionIndex]);

        const res = await fetch("/api/interview", { method: "POST", body: formData});
        const json = await res.json();
        setFeedback(json);

        // Reset for next question
        setChunks([]);
        setRecorder(null);
        setRecording(false);

        // Move to next question if available
        setCurrentQuestionIndex((prev) => (prev + 1) % questions.length);
    };

    return (
        <div className="max-w-2xl mx-auto p-8 space-y-4">
            <h1 className="text-3xl font-bold">AI Mock Interview</h1>
            
            <div>
                <h2 className="text-xl font-semibold">Question:</h2>
                <p className="mt-2">{questions[currentQuestionIndex]}</p>
            </div>

            {!recording ? (
                <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={startRecording}>
                    🎙️ Start Recording
                </button>
            ) : (
                <button className="bg-red-600 text-white px-4 py-2 rounded" onClick={stopRecording}>
                    ⏹️ Stop
                </button>
            )}

            {chunks.length > 0 && !recording && (
                <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={submitAudio}>
                    🚀 Submit for Feedback
                </button>
            )}

            {feedback && (
                <div className="mt-6">
                    <InterviewFeedback {...feedback} />
                </div>
            )}
        </div>
    );
}
