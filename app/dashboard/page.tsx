'use client';

import React, { useState } from 'react';
import ApplicationCard from '../components/ApplicationCard';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  // Example applications with different progress stages
  const applications = [
    {
      id: 1,
      companyLogo: '/images/huddlehive.jpeg',
      jobTitle: 'HuddleHive Graduate Scheme 2026',
      currentStep: 2 // Online Assessment stage
    },
    {
      id: 2,
      companyLogo: '/images/huddlehive.jpeg',
      jobTitle: 'HuddleHive Software Engineer',
      currentStep: 0 // Application Started stage
    },
    {
      id: 3,
      companyLogo: '/images/huddlehive.jpeg',
      jobTitle: 'HuddleHive Product Manager',
      currentStep: 4 // Accepted stage
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="poppins-semibold text-3xl mb-8 text-gray-800">My Applications</h1>

          <div className="space-y-6">
            {applications.map(app => (
              <ApplicationCard
                key={app.id}
                companyLogo={app.companyLogo}
                jobTitle={app.jobTitle}
                currentStep={app.currentStep}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
