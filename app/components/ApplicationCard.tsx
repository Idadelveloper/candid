import React from 'react';
import Image from 'next/image';
import MultiStepProgressBar from './MultiStepProgressBar';

interface ApplicationCardProps {
  companyLogo: string;
  jobTitle: string;
  currentStep: number;
}

const ApplicationCard: React.FC<ApplicationCardProps> = ({
  companyLogo,
  jobTitle,
  currentStep
}) => {
  const applicationSteps = [
    "Application Started",
    "Application Submitted",
    "Online Assessment",
    "On-site Interview",
    "Accepted"
  ];

  return (
    <div className="flex w-full bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
      <div className="w-1/6 flex items-center justify-center p-4 bg-gray-50">
        <div className="relative w-16 h-16 rounded-full overflow-hidden">
          <Image
            src={companyLogo}
            alt="Company Logo"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      </div>

      {/* Content section (5/6 of the card) */}
      <div className="w-5/6 p-6">
        {/* Job title */}
        <h3 className="poppins-semibold text-xl mb-4 text-gray-800">{jobTitle}</h3>
        
        {/* Progress bar */}
        <div className="mt-2">
          <MultiStepProgressBar 
            steps={applicationSteps} 
            currentStep={currentStep} 
          />
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;