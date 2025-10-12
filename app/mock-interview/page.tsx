"use client";

import { useEffect, useRef, useState } from "react";
import InterviewFeedback from "../components/InterviewFeedback";

interface Feedback{
    confidence: number,
    clarity: number,
    contentRelevance: number,
    summary: string;
}

export default function MockInterviewPage() {
    const questions = [
        "Tell me about a time you solved a difficult problem at work.",
        "How do you handle tight deadlines?",
        "Describe a situation where you disagreed with a teammate and how you resolved it.",
    ];

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [previewStream, setPreviewStream] = useState<MediaStream | null>(null);
    const previewVideoRef = useRef<HTMLVideoElement | null>(null);

    const [recording, setRecording] = useState(false);
    const recorderRef = useRef<MediaRecorder | null>(null);
    const [chunks, setChunks] = useState<BlobPart[]>([]);
    const [feedback, setFeedback] = useState<Feedback | null>(null);

    // Start camera for preview only (no video upload)
    const startCameraPreview = async () => {
        try {
            const s = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
            setPreviewStream(s);
            if (previewVideoRef.current) {
                previewVideoRef.current.srcObject = s;
                previewVideoRef.current.play().catch(() => {});
            }
        } catch (err) {
            console.warn("Camera preview not available:", err);
            // fallback: you can still record audio only
            const s = await navigator.mediaDevices.getUserMedia({ audio: true });
            setPreviewStream(s);
        }
    };

    useEffect(() => {
        // start preview when the component mounts (optional)
        startCameraPreview();

        return () => {
            // cleanup preview tracks on unmount
            if (previewStream) {
                previewStream.getTracks().forEach((t) => t.stop());
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Start recording: create audio-only stream from preview (or request audio if none)
    const startRecording = async () => {
        if (recording) return;
        let audioStream: MediaStream | null = null;

        try {
            if (previewStream && previewStream.getAudioTracks().length > 0) {
                // use the existing audio track for recording
                const audioTrack = previewStream.getAudioTracks()[0];
                audioStream = new MediaStream([audioTrack]);
            } else {
                // fallback: request audio
                audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            }

            const mediaRecorder = new MediaRecorder(audioStream);
            const localChunks: BlobPart[] = [];
            mediaRecorder.ondataavailable = (e) => localChunks.push(e.data);
            mediaRecorder.onstop = () => setChunks(localChunks);

            mediaRecorder.start();
            recorderRef.current = mediaRecorder;
            setRecording(true);
            setFeedback(null);
        } catch (err) {
            console.error("Failed to start recording:", err);
            alert("Cannot start recording. Check microphone permissions.");
        }
    };

    // Stop recording but DO NOT stop preview camera
    const stopRecording = () => {
        recorderRef.current?.stop();
        recorderRef.current = null;
        setRecording(false);
    };

    // Submit only audio blob to backend with question
    const submitAudio = async () => {
        if (!chunks.length) return alert("No recording found.");

        const blob = new Blob(chunks, { type: "audio/webm" });
        const formData = new FormData();
        formData.append("file", blob, "answer.webm");
        formData.append("question", questions[currentQuestionIndex]);

        try {
            // show simple processing UI if needed
            const res = await fetch("/api/interview", { method: "POST", body: formData });
            const json = await res.json();
            setFeedback(json);
        } catch (err) {
            console.error("Submit failed:", err);
            alert("Failed to submit audio. Check console for details.");
        } finally {
            // Reset so user can record again while keeping video preview on
            setChunks([]);
            setRecording(false);
            recorderRef.current = null;
            setCurrentQuestionIndex((prev) => (prev + 1) % questions.length);
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-6 space-y-4">
            <h1 className="text-3xl font-bold">AI Mock Interview (Video Preview)</h1>

            {/* Video preview (local only) */}
            <div className="bg-gray-100 p-3 rounded">
                <video
                    ref={previewVideoRef}
                    className="w-full h-56 bg-black rounded"
                    playsInline
                    muted /* ensure no echo */
                />
                <p className="mt-2 text-sm text-gray-600">
                    Your camera is on for preview only - we record audio only and do not upload video.
                </p>
            </div>

            <div className="p-4 border rounded">
                <h2 className="text-lg font-semibold">Question</h2>
                <p className="mt-2">{questions[currentQuestionIndex]}</p>
            </div>

            <div className="flex items-center gap-3">
                {!recording ? (
                    <button
                        onClick={startRecording}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        🎙️ Start Recording
                    </button>
                ) : (
                    <button onClick={stopRecording} className="bg-red-600 text-white px-4 py-2 rounded">
                        ⏹️ Stop
                    </button>
                )}

                {chunks.length > 0 && !recording && (
                    <button onClick={submitAudio} className="bg-blue-600 text-white px-4 py-2 rounded">
                        🚀 Submit for Feedback
                    </button>
                )}

                <button
                    onClick={startCameraPreview}
                    className="bg-gray-200 px-3 py-2 rounded text-sm"
                >
                    🔄 Restart Preview
                </button>
            </div>

            {feedback && (
                <div className="mt-6">
                    <InterviewFeedback {...feedback} />
                </div>
            )}
        </div>
    );
}
