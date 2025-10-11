'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InterviewFeedbackCard from '../components/InterviewFeedbackCard';
import Image from 'next/image';

export default function InterviewsFeedback() {
  const feedbackData = [
    {
      id: 1,
      totalScore: 85,
      date: 'May 15, 2023',
      interviewType: 'Behavioral Interview',
      feedback: 'You demonstrated strong communication skills and provided concrete examples from your past experiences. Your answers were structured well using the STAR method.\n\nAreas for improvement include being more concise in some responses and providing more quantifiable results where possible.',
      scoringCriteria: [
        { name: 'Communication', score: 90 },
        { name: 'Clarity', score: 85 },
        { name: 'Relevance', score: 80 },
        { name: 'Structure', score: 85 }
      ]
    },
    {
      id: 2,
      totalScore: 78,
      date: 'June 2, 2023',
      interviewType: 'Technical Interview',
      feedback: 'Your technical knowledge was solid and you were able to explain complex concepts clearly. You approached problem-solving methodically and communicated your thought process well.\n\nConsider practicing more algorithm questions and working on optimizing your solutions for time and space complexity.',
      scoringCriteria: [
        { name: 'Technical Knowledge', score: 82 },
        { name: 'Problem Solving', score: 75 },
        { name: 'Code Quality', score: 70 },
        { name: 'Communication', score: 85 }
      ]
    },
    {
      id: 3,
      totalScore: 92,
      date: 'July 10, 2023',
      interviewType: 'Case Interview',
      feedback: 'Excellent job breaking down the business problem and structuring your analysis. Your recommendations were data-driven and practical, and you handled follow-up questions with confidence.\n\nTo further improve, consider incorporating more industry-specific knowledge and trends in your analysis.',
      scoringCriteria: [
        { name: 'Analysis', score: 95 },
        { name: 'Structure', score: 90 },
        { name: 'Recommendations', score: 88 },
        { name: 'Q&A Handling', score: 95 }
      ]
    },
    {
      id: 4,
      totalScore: 88,
      date: 'August 5, 2023',
      interviewType: 'System Design Interview',
      feedback: 'You showed a strong understanding of system architecture principles and effectively communicated your design decisions. Your approach to scalability and fault tolerance was particularly impressive.\n\nTo further enhance your performance, consider diving deeper into specific implementation details and trade-offs between different technologies.',
      scoringCriteria: [
        { name: 'Architecture', score: 90 },
        { name: 'Scalability', score: 85 },
        { name: 'Communication', score: 92 },
        { name: 'Technical Depth', score: 85 }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-8">
        <div className="max-w-7xl mx-auto relative min-h-[800px]">
          {/* Background image container */}
          <div className="absolute inset-0 w-full h-full z-0 opacity-70">
            <div className="relative w-full h-full">
              {/* Left side image */}
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1/4 h-1/2 hidden md:block">
                <Image
                  src="/images/page-left.png"
                  alt="Page left decoration"
                  fill
                  style={{ objectFit: 'contain', objectPosition: 'center left' }}
                  priority
                />
              </div>

              {/* Right side image */}
              <div className="absolute right-0 bottom-0 w-1/4 h-1/2 hidden md:block">
                <Image
                  src="/images/page-right.png"
                  alt="Page right decoration"
                  fill
                  style={{ objectFit: 'contain', objectPosition: 'bottom right' }}
                  priority
                />
              </div>
            </div>
          </div>

          <h1 className="poppins-bold text-4xl text-gray-800 mb-8 text-center relative z-10">Mock Interview Feedback</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-8 px-8 md:px-16 relative z-10">
            {feedbackData.map((feedback) => (
              <InterviewFeedbackCard
                key={feedback.id}
                totalScore={feedback.totalScore}
                date={feedback.date}
                interviewType={feedback.interviewType}
                feedback={feedback.feedback}
                scoringCriteria={feedback.scoringCriteria}
              />
            ))}
          </div>

          {feedbackData.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="poppins-medium text-gray-600 mb-4">
                You haven't completed any mock interviews yet.
              </p>
              <a
                href="/interview-prep"
                className="bg-blue-600 text-white poppins-medium px-6 py-3 rounded-md hover:bg-blue-700 transition-colors inline-block"
              >
                Start a Mock Interview
              </a>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
