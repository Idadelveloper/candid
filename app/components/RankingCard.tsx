import React from 'react';
import Image from 'next/image';

interface RankingCardProps {
  position: number;
  name: string;
  avatar: string;
  applications: number;
  points: number;
  isCurrentUser?: boolean;
  field?: string;
}

const RankingCard: React.FC<RankingCardProps> = ({
  position,
  name,
  avatar,
  applications,
  points,
  isCurrentUser = false,
  field
}) => {
  return (
    <div className={`p-4 flex items-center ${isCurrentUser ? 'bg-[#0c3f58]' : ''}`}>
      {/* Position */}
      <div className="w-12 flex-shrink-0 flex justify-center">
        <span className="poppins-bold text-xl text-white">#{position}</span>
      </div>

      {/* Avatar */}
      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0 mx-4">
        <Image
          src={avatar}
          alt={`${name}'s avatar`}
          width={48}
          height={48}
          className="object-cover"
        />
      </div>

      {/* Name and field */}
      <div className="flex-grow">
        <h3 className="poppins-semibold text-white">{name}</h3>
        {field && (
          <p className="poppins-regular text-gray-200 text-sm">{field}</p>
        )}
      </div>

      {/* Applications */}
      <div className="px-4 text-center">
        <p className="poppins-bold text-white">{applications}</p>
        <p className="poppins-regular text-gray-200 text-xs">Applications</p>
      </div>

      {/* Points */}
      <div className="px-4 text-center">
        <p className="poppins-bold text-white">{points.toLocaleString()}</p>
        <p className="poppins-regular text-gray-200 text-xs">Points</p>
      </div>
    </div>
  );
};

export default RankingCard;
