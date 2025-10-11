import React from 'react';

interface ScoringCriterion {
  name: string;
  score: number;
}

interface InterviewFeedbackCardProps {
  totalScore: number;
  date: string;
  interviewType: string;
  feedback: string;
  scoringCriteria: ScoringCriterion[];
}

const InterviewFeedbackCard: React.FC<InterviewFeedbackCardProps> = ({
  totalScore,
  date,
  interviewType,
  feedback,
  scoringCriteria
}) => {
  return (
    <div className="bg-[#D9D9D9] hover:bg-[#93DDFF] rounded-lg p-4 transition-colors shadow-lg border border-gray-200 h-full">
      <div className="flex justify-between mb-3">
        <div>
          <div className="flex items-center">
            <span className="poppins-bold text-4xl text-blue-600">{totalScore}%</span>
          </div>
          <p className="poppins-regular text-gray-500 text-sm">{date}</p>
        </div>

        <div className="flex flex-col items-end">
          {scoringCriteria.map((criterion, index) => (
            <div key={index} className="flex items-center mb-1 last:mb-0">
              <span className="poppins-medium text-gray-700 mr-2 text-sm">{criterion.name}:</span>
              <span className="poppins-semibold text-blue-600 text-sm">{criterion.score}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-2">
        <span className="bg-blue-100 text-blue-800 poppins-medium px-2 py-1 rounded-full text-xs">
          {interviewType}
        </span>
      </div>

      <p className="poppins-regular text-gray-700 whitespace-pre-line text-sm">{feedback}</p>
    </div>
  );
};

export default InterviewFeedbackCard;
