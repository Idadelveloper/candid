type Props = {
    confidence: number;
    clarity: number;
    contentRelevance: number;
    summary: string;
};

export default function InterviewFeedback({ confidence, clarity, contentRelevance, summary }: Props) {
    return (
        <div className="bg-white shadow p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-3">AI Feedback</h2>
            <p>Confidence: {confidence}%</p>
            <p>Clarity: {clarity}%</p>
            <p>Content Relevance: {contentRelevance}%</p>
            <p className="mt-3 italic">{summary}</p>
        </div>
    );
}
