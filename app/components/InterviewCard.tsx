import React from 'react';
import { FaVideo } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface InterviewCardProps {
  title: string;
  description: string;
  onStart: () => void;
  icon?: IconType;
}

const InterviewCard: React.FC<InterviewCardProps> = ({
  title,
  description,
  onStart,
  icon: Icon = FaVideo
}) => {
  return (
    <div className="flex w-full bg-white rounded-4xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      {/* Icon section (left side) */}
      <div className="w-16 flex items-center justify-center p-4 bg-blue-50">

        <Icon className="text-[#1A7FAE] text-3xl" />

      </div>

      {/* Content section (middle) */}
      <div className="flex-grow p-6 bg-[#E6E1E1B8]">
        {/* Interview title */}
        <h3 className="poppins-semibold text-xl mb-2 text-gray-800">{title}</h3>

        {/* Interview description */}
        <p className="poppins-regular text-gray-600">{description}</p>
      </div>

      {/* Button section (right side) */}
      <div className="flex items-center p-6 bg-gray-50">
        <button 
          onClick={onStart}

          className="flex items-center justify-center bg-[#1A7FAE] text-white poppins-medium px-4 py-2 rounded-3xl hover:bg-[#105474] transition-colors"
        >
          <FaVideo className="mr-2" />
          Start
        </button>
      </div>
    </div>
  );
};

export default InterviewCard;
