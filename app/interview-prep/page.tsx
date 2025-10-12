'use client';

import React from 'react';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InterviewCard from '../components/InterviewCard';
import { FaUserTie, FaCode, FaCogs, FaChartLine } from 'react-icons/fa';

export default function InterviewPrep() {
  const handleStartInterview = (type: string) => {
    console.log(`Starting ${type} interview`);
  };

  const interviewTypes = [
    {
      id: 'behavioral',
      title: 'Behavioral Interview',
      description: 'Assess how you have handled various work situations to predict your future job performance. Practice answering questions about your past experiences, teamwork, leadership, and problem-solving skills.',
      onStart: () => handleStartInterview('behavioral'),
      icon: FaUserTie
    },
    {
      id: 'coding',
      title: 'Coding Interview',
      description: 'Demonstrate your programming skills by solving algorithmic problems in real-time. Practice coding challenges, data structures, algorithms, and explaining your thought process clearly.',
      onStart: () => handleStartInterview('coding'),
      icon: FaCode
    },
    {
      id: 'technical',
      title: 'Technical Interview',
      description: 'Show your technical knowledge and problem-solving abilities related to your field. Practice answering questions about technologies, methodologies, and technical concepts relevant to the job.',
      onStart: () => handleStartInterview('technical'),
      icon: FaCogs
    },
    {
      id: 'case',
      title: 'Case Interview',
      description: 'Solve business problems and demonstrate analytical thinking. Practice analyzing business scenarios, structuring your approach, and communicating your recommendations effectively.',
      onStart: () => handleStartInterview('case'),
      icon: FaChartLine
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

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <h1 className="poppins-bold text-3xl text-gray-800">AI-Assisted Interview Preparation</h1>
                <a href="/interviews-feedback" className="text-[#27ABE8] poppins-medium hover:underline flex items-center">
                  View previous interviews
                </a>
              </div>
              <p className="poppins-regular text-gray-600 mb-3">
                Practice with our AI-powered interview simulations and receive personalized feedback to improve your skills. Select an interview type below to get started.
              </p>
            </div>

            <div className="space-y-6">
              {interviewTypes.map((interview) => (
                <InterviewCard
                  key={interview.id}
                  title={interview.title}
                  description={interview.description}
                  onStart={interview.onStart}
                  icon={interview.icon}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
