"use client";
import React, { useEffect, useState } from "react";
import LayoutWithBackground from "../components/LayoutWithBackground";
import { useRouter } from "next/navigation";

type Job = {
  id: string;
  title: string;
  company: string;
  logo: string;
  description: string;
  skillMatch: number;
  recommended?: boolean;
};

export default function FindJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [recommendedJobs, setRecommendedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulating API call to fetch jobs
    async function fetchJobs() {
      try {
        // In a real app, this would be an API call
        // For now, we'll use mock data
        setTimeout(() => {
          // Set recommended jobs - AI-suggested based on user profile
          setRecommendedJobs([
            {
              id: "r1",
              title: "Senior Data Scientist",
              company: "TechInnovate",
              logo: "/images/huddlehive.jpeg", // Using existing image as placeholder
              description: "Perfect match for your machine learning expertise! Join our data science team to develop cutting-edge AI solutions for enterprise clients. Your background in statistical modeling and Python makes you an ideal candidate.",
              skillMatch: 95,
              recommended: true,
            },
            {
              id: "r2",
              title: "Full Stack Developer",
              company: "WebSolutions",
              logo: "/images/hackathonparty.png", // Using existing image as placeholder
              description: "Based on your React and Node.js experience, you'd be a great fit for our development team. We're building modern web applications for clients across various industries.",
              skillMatch: 92,
              recommended: true,
            },
          ]);

          // Set regular job listings
          setJobs([
            {
              id: "1",
              title: "Data Analytics Intern",
              company: "HuddleHive",
              logo: "/images/huddlehive.jpeg",
              description: "We're looking for a sharp, detail-oriented Data Analyst Intern to join our team. You'll work on real projects, helping to turn raw data into valuable business insights. This is a chance to apply your academic skills and learn from experienced data professionals in a fast-paced environment.",
              skillMatch: 75,
            },
            {
              id: "2",
              title: "Software Engineer Intern",
              company: "HackathonParty",
              logo: "/images/hackathonparty.png",
              description: "Join our engineering team as a Software Engineer Intern. You'll help us build and improve software that customers use daily. This hands-on role lets you contribute to an agile development team and learn best practices from senior engineers.",
              skillMatch: 75,
            },
            {
              id: "3",
              title: "UX/UI Designer",
              company: "DesignCraft",
              logo: "/images/huddlehive.jpeg", // Using existing image as placeholder
              description: "We're seeking a creative UX/UI Designer to join our team. You'll work on designing intuitive and engaging user experiences for our digital products. This role requires a good eye for design, attention to detail, and a user-centered approach.",
              skillMatch: 82,
            },
            {
              id: "4",
              title: "Marketing Coordinator",
              company: "BrandBoost",
              logo: "/images/hackathonparty.png", // Using existing image as placeholder
              description: "Join our marketing team as a Marketing Coordinator. You'll assist in planning and executing marketing campaigns, managing social media accounts, and analyzing campaign performance. This role is perfect for someone who is creative, organized, and has strong communication skills.",
              skillMatch: 68,
            },
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        console.error("Failed to fetch jobs", err);
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

  return (
    <LayoutWithBackground>
      {loading ? (
        <div className="flex items-center justify-center h-[70vh]">
          <p className="text-lg font-medium">Loading Jobs...</p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-4">Find Your Next Opportunity</h1>
            <p className="text-gray-600 text-lg">
              Browse through our curated list of job opportunities that match your skills and interests.
            </p>
          </div>

          {/* AI-Recommended Jobs Section */}
          {recommendedJobs.length > 0 && (
            <div className="mb-16">
              <div className="flex items-center justify-center mb-8">
                <h2 className="text-2xl font-semibold text-center">
                  AI-Recommended Jobs
                </h2>
                <span className="ml-3 bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
                  Based on your profile
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recommendedJobs.map((job) => (
                  <div key={job.id} className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-md text-gray-900 relative">
                    <div className="absolute top-4 right-4">
                      <span className="bg-[#1A7FAE] text-white text-xs px-2 py-1 rounded-full">
                        {job.skillMatch}% Match
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={job.logo}
                        alt={`${job.company} logo`}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div className="text-left">
                        <p className="font-semibold text-lg">{job.title}</p>
                        <p className="text-sm text-gray-700">{job.company}</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 leading-relaxed text-left mb-4">
                      {job.description}
                    </p>

                    <div className="mt-6 flex justify-center">
                      <button 
                        onClick={() => router.push(`/job-details/${job.id}`)}
                        className="bg-[#1A7FAE] text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-700 transition"
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <h2 className="text-2xl font-semibold text-center mb-8">All Available Positions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <div key={job.id} className="bg-[#D9D9D9] rounded-2xl p-6 shadow-md text-gray-900">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={job.logo}
                    alt={`${job.company} logo`}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-lg">{job.title}</p>
                    <p className="text-sm text-gray-700">Skill Match: {job.skillMatch}%</p>
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed text-left mb-4">
                  {job.description}
                </p>

                <div className="mt-6 flex justify-center">
                  <button 
                    onClick={() => router.push(`/job-details/${job.id}`)}
                    className="bg-[#1A7FAE] text-white font-semibold px-6 py-2 rounded-full hover:bg-blue-700 transition"
                  >
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </LayoutWithBackground>
  );
}
