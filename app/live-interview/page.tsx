"use client";

import { useState, useRef } from "react";
import Navbar from "@/app/components/Navbar";

export default function LiveInterviewPage() {
    const [conversation, setConversation] = useState<
        { role: "ai" | "user"; text: string }[]
    >([]);
    const [recording, setRecording] = useState(false);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const [chunks, setChunks] = useState<BlobPart[]>([]);
    const [aiAudioUrl, setAiAudioUrl] = useState<string | null>(null);
    const [aiText, setAiText] = useState<string>("");

    // Start audio recording only (video is fake)
    const startRecording = async () => {
        if (recording) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            const localChunks: BlobPart[] = [];
            mediaRecorder.ondataavailable = (e) => localChunks.push(e.data);
            mediaRecorder.onstop = () => setChunks(localChunks);
            mediaRecorder.start();
            recorderRef.current = mediaRecorder;
            setRecording(true);
        } catch (err) {
            console.error("Failed to start recording:", err);
            alert("Cannot start recording. Check microphone permissions.");
        }
    };

    const stopRecording = () => {
        recorderRef.current?.stop();
        recorderRef.current = null;
        setRecording(false);
    };

    const sendAudio = async (endInterview = false) => {
        if (!chunks.length && !endInterview) return alert("No recording found.");

        const formData = new FormData();
        if (!endInterview) {
            const blob = new Blob(chunks, { type: "audio/webm" });
            formData.append("file", blob, "answer.webm");
        }
        formData.append("conversation", JSON.stringify(conversation));
        formData.append("endInterview", endInterview ? "true" : "false");

        try {
            const res = await fetch("/api/live-interview", { method: "POST", body: formData });
            const data = await res.json();

            if (endInterview && data.scores) {
                alert(
                    `Interview ended!\n\nConfidence: ${data.scores.confidence}\nClarity: ${data.scores.clarity}\nContent Relevance: ${data.scores.contentRelevance}\n\nSummary: ${data.scores.summary}`
                );
                setConversation([]);
                setAiText("");
                setAiAudioUrl(null);
                setChunks([]);
                return;
            }

            if (data.audioUrl) {
                setAiAudioUrl(data.audioUrl);
                setAiText(data.nextQuestion || "");
                const audio = new Audio(data.audioUrl);
                audio.play();
            }

            if (!endInterview && chunks.length) {
                const transcript = data.userTranscript || "";
                setConversation((prev) => [...prev, { role: "user", text: transcript }]);
            }
            if (data.nextQuestion) {
                setConversation((prev) => [...prev, { role: "ai", text: data.nextQuestion }]);
            }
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
            <Navbar/>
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
                <div className="flex items-center gap-3 justify-between ">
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
                                className="hover:bg-[#105474] border-[#105474] border-3 text-[#105474] hover:text-white px-4 py-2 rounded-3xl ml-2"
                            >
                                🚀 Submit Answer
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
