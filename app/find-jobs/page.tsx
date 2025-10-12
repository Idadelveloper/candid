'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import LayoutWithBackground from '../components/LayoutWithBackground';
import Footer from '../components/Footer';
import { FaSearch, FaFilter, FaMapMarkerAlt, FaBriefcase, FaDollarSign, FaStar, FaRegStar, FaBookmark, FaRegBookmark } from 'react-icons/fa';

// Mock data for user profile
const userProfile = {
  name: "The Hack Sisters",
  skills: ["JavaScript", "React", "Node.js", "Python", "Data Analysis"],
  experience: 2,
  preferredLocations: ["London", "Remote"],
  preferredRoles: ["Software Engineer", "Data Analyst", "Frontend Developer"],
  savedJobs: [2, 5]
};

// Mock data for jobs
const jobsData = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "HuddleHive",
    logo: "/images/huddlehive.jpeg",
    location: "London",
    type: "Full-time",
    salary: "£45,000 - £60,000",
    skills: ["JavaScript", "React", "CSS", "HTML"],
    description: "We're looking for a talented Frontend Developer to join our growing team. You'll be responsible for building beautiful, responsive user interfaces for our web applications.",
    matchScore: 92,
    posted: "2 days ago",
    featured: true
  },
  {
    id: 2,
    title: "Data Analyst",
    company: "DataDriven",
    logo: "/images/hackathonparty.png",
    location: "Remote",
    type: "Full-time",
    salary: "£40,000 - £55,000",
    skills: ["Python", "SQL", "Data Visualization", "Excel"],
    description: "Join our data team to help extract insights from complex datasets. You'll work with stakeholders to understand business needs and deliver actionable intelligence.",
    matchScore: 88,
    posted: "1 week ago",
    featured: true
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "TechInnovate",
    logo: "/images/huddlehive.jpeg",
    location: "Manchester",
    type: "Full-time",
    salary: "£50,000 - £70,000",
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    description: "We're seeking a Full Stack Developer to help build our next generation of web applications. You'll work across the entire stack, from database to frontend.",
    matchScore: 85,
    posted: "3 days ago",
    featured: false
  },
  {
    id: 4,
    title: "UX/UI Designer",
    company: "DesignMasters",
    logo: "/images/hackathonparty.png",
    location: "London",
    type: "Contract",
    salary: "£400 - £500 per day",
    skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
    description: "Join our design team to create beautiful, intuitive user experiences. You'll work closely with product managers and developers to bring designs to life.",
    matchScore: 70,
    posted: "5 days ago",
    featured: false
  },
  {
    id: 5,
    title: "Backend Engineer",
    company: "ServerSide",
    logo: "/images/huddlehive.jpeg",
    location: "Remote",
    type: "Full-time",
    salary: "£55,000 - £75,000",
    skills: ["Python", "Django", "PostgreSQL", "AWS"],
    description: "We're looking for a Backend Engineer to help scale our infrastructure. You'll be responsible for designing and implementing APIs, optimizing database performance, and ensuring system reliability.",
    matchScore: 82,
    posted: "1 day ago",
    featured: true
  },
  {
    id: 6,
    title: "Machine Learning Engineer",
    company: "AI Innovations",
    logo: "/images/hackathonparty.png",
    location: "Cambridge",
    type: "Full-time",
    salary: "£60,000 - £85,000",
    skills: ["Python", "TensorFlow", "PyTorch", "Data Science"],
    description: "Join our AI team to develop cutting-edge machine learning models. You'll work on challenging problems and help push the boundaries of what's possible with AI.",
    matchScore: 78,
    posted: "2 weeks ago",
    featured: false
  },
  {
    id: 7,
    title: "DevOps Engineer",
    company: "CloudNative",
    logo: "/images/huddlehive.jpeg",
    location: "Remote",
    type: "Full-time",
    salary: "£50,000 - £70,000",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    description: "We're seeking a DevOps Engineer to help automate and optimize our infrastructure. You'll work on containerization, CI/CD pipelines, and cloud infrastructure.",
    matchScore: 75,
    posted: "4 days ago",
    featured: false
  },
  {
    id: 8,
    title: "Product Manager",
    company: "ProductFirst",
    logo: "/images/hackathonparty.png",
    location: "London",
    type: "Full-time",
    salary: "£55,000 - £75,000",
    skills: ["Product Strategy", "Agile", "User Research", "Roadmapping"],
    description: "Join our product team to help define and execute our product strategy. You'll work closely with designers, engineers, and stakeholders to deliver exceptional products.",
    matchScore: 68,
    posted: "1 week ago",
    featured: false
  }
];

// Job card component
const JobCard = ({ job, isSaved, onSaveToggle, onViewDetails }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md p-6 ${job.featured ? 'border-2 border-blue-500' : ''}`}>
      {job.featured && (
        <div className="absolute top-4 right-4 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
          Featured
        </div>
      )}
      
      <div className="flex items-start">
        <div className="relative w-16 h-16 rounded-lg overflow-hidden mr-4 flex-shrink-0">
          <Image
            src={job.logo}
            alt={`${job.company} logo`}
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="poppins-semibold text-xl text-gray-800">{job.title}</h3>
              <p className="poppins-medium text-gray-600">{job.company}</p>
            </div>
            <button 
              onClick={() => onSaveToggle(job.id)}
              className="text-gray-400 hover:text-blue-500"
            >
              {isSaved ? <FaBookmark className="h-5 w-5 text-blue-500" /> : <FaRegBookmark className="h-5 w-5" />}
            </button>
          </div>
          
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
              <FaMapMarkerAlt className="mr-1 text-gray-500" /> {job.location}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
              <FaBriefcase className="mr-1 text-gray-500" /> {job.type}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
              <FaDollarSign className="mr-1 text-gray-500" /> {job.salary}
            </span>
          </div>
          
          <div className="mt-3">
            <p className="text-gray-700 line-clamp-2">{job.description}</p>
          </div>
          
          <div className="mt-3 flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <span 
                key={index} 
                className={`text-xs px-2 py-1 rounded-full ${
                  userProfile.skills.includes(skill) 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
          
          <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-20 bg-gray-200 rounded-full h-2.5 mr-2">
                <div 
                  className={`h-2.5 rounded-full ${
                    job.matchScore >= 85 ? 'bg-green-500' : 
                    job.matchScore >= 70 ? 'bg-blue-500' : 'bg-yellow-500'
                  }`} 
                  style={{ width: `${job.matchScore}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-700">{job.matchScore}% Match</span>
            </div>
            <span className="text-sm text-gray-500">{job.posted}</span>
          </div>
          
          <div className="mt-4">
            <button 
              onClick={() => onViewDetails(job)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors poppins-medium"
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Job details modal component
const JobDetailsModal = ({ job, onClose, isSaved, onSaveToggle }) => {
  if (!job) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div className="flex items-start">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden mr-4 flex-shrink-0">
                <Image
                  src={job.logo}
                  alt={`${job.company} logo`}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
              <div>
                <h2 className="poppins-bold text-2xl text-gray-800">{job.title}</h2>
                <p className="poppins-medium text-xl text-gray-600">{job.company}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                    <FaMapMarkerAlt className="mr-1 text-gray-500" /> {job.location}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                    <FaBriefcase className="mr-1 text-gray-500" /> {job.type}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                    <FaDollarSign className="mr-1 text-gray-500" /> {job.salary}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => onSaveToggle(job.id)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                {isSaved ? <FaBookmark className="h-6 w-6 text-blue-500" /> : <FaRegBookmark className="h-6 w-6 text-gray-400" />}
              </button>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="mt-6">
            <div className="flex items-center mb-4">
              <h3 className="poppins-semibold text-lg text-gray-800 mr-2">Match Score:</h3>
              <div className="flex items-center">
                <div className="w-24 bg-gray-200 rounded-full h-2.5 mr-2">
                  <div 
                    className={`h-2.5 rounded-full ${
                      job.matchScore >= 85 ? 'bg-green-500' : 
                      job.matchScore >= 70 ? 'bg-blue-500' : 'bg-yellow-500'
                    }`} 
                    style={{ width: `${job.matchScore}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-700">{job.matchScore}%</span>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="poppins-semibold text-lg text-gray-800 mb-2">Skills:</h3>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className={`px-3 py-1 rounded-full ${
                      userProfile.skills.includes(skill) 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {skill}
                    {userProfile.skills.includes(skill) && (
                      <span className="ml-1 text-green-600">✓</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="poppins-semibold text-lg text-gray-800 mb-2">Job Description:</h3>
              <p className="text-gray-700 leading-relaxed">
                {job.description}
                <br /><br />
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                <br /><br />
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
            
            <div className="mb-6">
              <h3 className="poppins-semibold text-lg text-gray-800 mb-2">Requirements:</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Bachelor's degree in Computer Science or related field</li>
                <li>2+ years of experience in {job.title} role</li>
                <li>Proficiency in {job.skills.join(', ')}</li>
                <li>Strong problem-solving skills and attention to detail</li>
                <li>Excellent communication and teamwork abilities</li>
              </ul>
            </div>
            
            <div className="mb-6">
              <h3 className="poppins-semibold text-lg text-gray-800 mb-2">Benefits:</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                <li>Competitive salary: {job.salary}</li>
                <li>Flexible working hours and remote options</li>
                <li>25 days annual leave + bank holidays</li>
                <li>Health insurance and wellness programs</li>
                <li>Professional development budget</li>
                <li>Regular team events and activities</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-4">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors poppins-medium">
              Apply Now
            </button>
            <button 
              onClick={() => onSaveToggle(job.id)}
              className={`px-4 py-3 rounded-lg transition-colors poppins-medium ${
                isSaved 
                  ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
              }`}
            >
              {isSaved ? 'Saved' : 'Save Job'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function FindJobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('');
  const [savedJobs, setSavedJobs] = useState(userProfile.savedJobs);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter jobs based on search term and filters
  const filteredJobs = jobsData.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesLocation = locationFilter ? job.location === locationFilter : true;
    const matchesJobType = jobTypeFilter ? job.type === jobTypeFilter : true;
    
    return matchesSearch && matchesLocation && matchesJobType;
  });
  
  // Get recommended jobs based on user profile
  const recommendedJobs = jobsData
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
  
  // Toggle job saved status
  const handleSaveToggle = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId) 
        : [...prev, jobId]
    );
  };
  
  // View job details
  const handleViewDetails = (job) => {
    setSelectedJob(job);
  };
  
  // Close job details modal
  const handleCloseDetails = () => {
    setSelectedJob(null);
  };
  
  // Get unique locations for filter
  const locations = [...new Set(jobsData.map(job => job.location))];
  
  // Get unique job types for filter
  const jobTypes = [...new Set(jobsData.map(job => job.type))];
  
  return (
    <>
      <LayoutWithBackground>
        <div className="max-w-7xl mx-auto">
          {/* Hero section */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 mb-8 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10">
              <svg width="300" height="300" viewBox="0 0 24 24" fill="white">
                <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 16H4V8h16v12z"/>
                <path d="M13 10h-2v3H8v2h3v3h2v-3h3v-2h-3v-3z"/>
              </svg>
            </div>
            <div className="relative z-10 max-w-3xl">
              <h1 className="poppins-bold text-4xl text-white mb-4">Find Your Dream Job</h1>
              <p className="poppins-medium text-xl text-blue-100 mb-6">
                Discover opportunities that match your skills and career goals
              </p>
              
              <div className="bg-white p-4 rounded-xl shadow-lg">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaSearch className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Job title, company, or skill"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <button 
                    className="md:hidden flex items-center justify-center px-4 py-3 bg-gray-100 rounded-lg text-gray-700"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <FaFilter className="mr-2" />
                    Filters
                  </button>
                  <div className="hidden md:flex items-center gap-4">
                    <select
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    >
                      <option value="">All Locations</option>
                      {locations.map(location => (
                        <option key={location} value={location}>{location}</option>
                      ))}
                    </select>
                    <select
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={jobTypeFilter}
                      onChange={(e) => setJobTypeFilter(e.target.value)}
                    >
                      <option value="">All Job Types</option>
                      {jobTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors poppins-medium">
                    Search
                  </button>
                </div>
                
                {/* Mobile filters */}
                {showFilters && (
                  <div className="mt-4 md:hidden flex flex-col gap-4">
                    <select
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    >
                      <option value="">All Locations</option>
                      {locations.map(location => (
                        <option key={location} value={location}>{location}</option>
                      ))}
                    </select>
                    <select
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={jobTypeFilter}
                      onChange={(e) => setJobTypeFilter(e.target.value)}
                    >
                      <option value="">All Job Types</option>
                      {jobTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Recommended jobs section */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="poppins-semibold text-2xl text-gray-800">Recommended For You</h2>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-green-500 mr-1"></div>
                <span className="text-sm text-gray-600">Based on your profile</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedJobs.map(job => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={savedJobs.includes(job.id)}
                  onSaveToggle={handleSaveToggle}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </div>
          
          {/* Profile match explanation */}
          <div className="bg-blue-50 rounded-xl p-6 mb-12">
            <h3 className="poppins-semibold text-xl text-gray-800 mb-4">Why We Recommend These Jobs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <FaStar className="text-blue-600" />
                  </div>
                  <h4 className="poppins-medium text-lg">Skills Match</h4>
                </div>
                <p className="text-gray-600">
                  These jobs require skills that match your profile, including {userProfile.skills.slice(0, 3).join(', ')}.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <FaMapMarkerAlt className="text-blue-600" />
                  </div>
                  <h4 className="poppins-medium text-lg">Location Preference</h4>
                </div>
                <p className="text-gray-600">
                  Based on your preferred locations: {userProfile.preferredLocations.join(', ')}.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center mb-2">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                    <FaBriefcase className="text-blue-600" />
                  </div>
                  <h4 className="poppins-medium text-lg">Role Alignment</h4>
                </div>
                <p className="text-gray-600">
                  These roles align with your career interests in {userProfile.preferredRoles.slice(0, 2).join(' and ')}.
                </p>
              </div>
            </div>
          </div>
          
          {/* All jobs section */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="poppins-semibold text-2xl text-gray-800">All Jobs</h2>
              <p className="text-gray-600">{filteredJobs.length} jobs found</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={savedJobs.includes(job.id)}
                    onSaveToggle={handleSaveToggle}
                    onViewDetails={handleViewDetails}
                  />
                ))
              ) : (
                <div className="col-span-2 py-12 text-center">
                  <p className="poppins-medium text-xl text-gray-600">No jobs match your search criteria.</p>
                  <p className="text-gray-500 mt-2">Try adjusting your filters or search term.</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Job application tips */}
          <div className="mt-16 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8 text-white">
            <h2 className="poppins-semibold text-2xl mb-6">Tips for Successful Applications</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white bg-opacity-10 rounded-lg p-5">
                <h3 className="poppins-medium text-xl mb-3">Tailor Your Resume</h3>
                <p className="text-gray-300">
                  Customize your resume for each application to highlight relevant skills and experience that match the job requirements.
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-5">
                <h3 className="poppins-medium text-xl mb-3">Prepare for Interviews</h3>
                <p className="text-gray-300">
                  Research the company, practice common questions, and use our Interview Prep tools to boost your confidence.
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-5">
                <h3 className="poppins-medium text-xl mb-3">Follow Up</h3>
                <p className="text-gray-300">
                  Send a thank-you note after interviews and don't be afraid to follow up if you haven't heard back within a week.
                </p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <button className="bg-white text-gray-900 hover:bg-gray-100 px-6 py-3 rounded-lg transition-colors poppins-medium">
                View More Resources
              </button>
            </div>
          </div>
        </div>
      </LayoutWithBackground>
      
      <Footer />
      
      {/* Job details modal */}
      {selectedJob && (
        <JobDetailsModal
          job={selectedJob}
          onClose={handleCloseDetails}
          isSaved={savedJobs.includes(selectedJob.id)}
          onSaveToggle={handleSaveToggle}
        />
      )}
    </>
  );
}