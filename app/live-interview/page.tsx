"use client";

import { useState, useRef } from "react";
import Navbar from "@/app/components/Navbar";

interface ConversationEntry {
    role: "ai" | "user";
    text: string;
}

interface InterviewResponse {
    audioUrl?: string;
    nextQuestion?: string;
    userTranscript?: string;
    scores?: {
        confidence: number;
        clarity: number;
        contentRelevance: number;
        summary: string;
    };
}

export default function LiveInterviewPage() {
    const [conversation, setConversation] = useState<ConversationEntry[]>([]);
    const [recording, setRecording] = useState(false);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const [chunks, setChunks] = useState<BlobPart[]>([]);
    const [aiAudioUrl, setAiAudioUrl] = useState<string | null>(null);
    const [aiText, setAiText] = useState<string>("");
    const [loadingAiAudio, setLoadingAiAudio] = useState(false);

    // Start audio recording
    const startRecording = async (): Promise<void> => {
        if (recording) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            const localChunks: BlobPart[] = [];
            mediaRecorder.ondataavailable = (e: BlobEvent) => localChunks.push(e.data);
            mediaRecorder.onstop = () => setChunks(localChunks);
            mediaRecorder.start();
            recorderRef.current = mediaRecorder;
            setRecording(true);
        } catch (err) {
            console.error("Failed to start recording:", err);
            alert("Cannot start recording. Check microphone permissions.");
        }
    };

    const stopRecording = (): void => {
        recorderRef.current?.stop();
        recorderRef.current = null;
        setRecording(false);
    };

    const sendAudio = async (endInterview = false): Promise<void> => {
        if (!chunks.length && !endInterview) {
            alert("No recording found.");
            return;
        }
        setLoadingAiAudio(true);

        const formData = new FormData();
        if (!endInterview) {
            const blob = new Blob(chunks, { type: "audio/webm" });
            formData.append("file", blob, "answer.webm");
        }
        formData.append("conversation", JSON.stringify(conversation));
        formData.append("endInterview", endInterview ? "true" : "false");

        try {
            const res = await fetch("/api/live-interview", { method: "POST", body: formData });
            const data: InterviewResponse = await res.json();

            // End interview
            if (endInterview && data.scores) {
                alert(
                    `Interview ended!\n\n` +
                    `Confidence: ${data.scores.confidence}\n` +
                    `Clarity: ${data.scores.clarity}\n` +
                    `Content Relevance: ${data.scores.contentRelevance}\n\n` +
                    `Summary: ${data.scores.summary}`
                );
                setConversation([]);
                setAiText("");
                setAiAudioUrl(null);
                setChunks([]);
                setLoadingAiAudio(false);
                return;
            }

            // Play AI audio response
            if (data.audioUrl) {
                setAiAudioUrl(data.audioUrl);
                setAiText(data.nextQuestion || "");
                const audio = new Audio(data.audioUrl);
                audio.play();
            }

            // Update conversation
            if (!endInterview && chunks.length) {
                const transcript = data.userTranscript ?? "";
                setConversation((prev) => [...prev, { role: "user", text: transcript }]);
            }

            if (data.nextQuestion) {
                setConversation((prev) => [...prev, { role: "ai", text: data.nextQuestion ?? "" }]);
                setAiText(data.nextQuestion ?? "");
            }
            setLoadingAiAudio(false);
        } catch (err) {
            console.error("Send audio failed:", err);
            alert("Failed to send audio. Check console.");
        } finally {
            setChunks([]);
            setRecording(false);
            recorderRef.current = null;
        }
    };

    return (
        <div>
            <Navbar />
            <div className="max-w-3xl mx-auto p-6 space-y-4">
                <h1 className="text-3xl font-bold">Live AI Mock Interview</h1>

                {/* Fake interviewer video */}
                <div className="rounded overflow-hidden w-full h-[480px] bg-black">
                    <video
                        src="/fake-interviewer.mp4"
                        autoPlay
                        loop
                        muted
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Conversation log */}
                <div className="border p-4 rounded bg-gray-50 space-y-2 max-h-64 overflow-y-auto">
                    {conversation.map((c, i) => (
                        <p key={i} className={c.role === "ai" ? "text-blue-600" : "text-gray-800"}>
                            {c.role === "ai" ? "AI: " : "You: "} {c.text}
                        </p>
                    ))}
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3 justify-between">
                    <div>
                        {!recording ? (
                            <button
                                onClick={startRecording}
                                className="bg-[#105474] text-white px-4 py-2 rounded-3xl hover:bg-[#0d3b4a]"
                            >
                                🎙️ Start Recording
                            </button>
                        ) : (
                            <button
                                onClick={stopRecording}
                                className="bg-red-600 text-white px-4 py-2 rounded-3xl"
                            >
                                ⏹️ Stop
                            </button>
                        )}
                        {chunks.length > 0 && !recording && (
                            <button
                                onClick={() => sendAudio()}
                                disabled={loadingAiAudio}
                                className={`border-2 border-[#105474] text-[#105474] px-4 py-2 rounded-3xl ml-2 transition
    ${loadingAiAudio
                                    ? "opacity-50 cursor-not-allowed bg-gray-200 text-gray-500 border-gray-300"
                                    : "hover:bg-[#105474] hover:text-white hover:border-[#105474]"}`}
                            >
                                {loadingAiAudio ? (
                                    <div className="flex items-center gap-2">
                                        <svg
                                            className="animate-spin h-5 w-5 text-[#105474]"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                            ></path>
                                        </svg>
                                        <span>Loading...</span>
                                    </div>
                                ) : (
                                    "🚀 Submit Answer"
                                )}
                            </button>
                        )}
                    </div>
                    <button
                        onClick={() => sendAudio(true)}
                        className="bg-[#105474] text-white px-4 py-2 rounded-3xl hover:bg-[#0d3b4a]"
                    >
                        🛑 End Interview
                    </button>
                </div>

                {/* AI feedback */}
                {aiText && (
                    <div className="mt-4 p-2 border rounded bg-gray-100">
                        <strong>AI:</strong> {aiText}
                    </div>
                )}
            </div>
        </div>
    );
}
