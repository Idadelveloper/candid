import React from 'react';
import Image from 'next/image';
import { FaMedal, FaTrophy, FaAward } from 'react-icons/fa';

interface TopRankerCardProps {
  position: 1 | 2 | 3;
  name: string;
  avatar: string;
  applications: number;
  points: number;
}

const TopRankerCard: React.FC<TopRankerCardProps> = ({
  position,
  name,
  avatar,
  applications,
  points
}) => {
  // Define medal colors and icons based on position
  const getMedalInfo = () => {
    switch (position) {
      case 1:
        return { icon: FaTrophy, color: 'text-yellow-500', bgColor: 'bg-yellow-100' };
      case 2:
        return { icon: FaMedal, color: 'text-gray-400', bgColor: 'bg-gray-100' };
      case 3:
        return { icon: FaMedal, color: 'text-amber-700', bgColor: 'bg-amber-100' };
      default:
        return { icon: FaAward, color: 'text-blue-500', bgColor: 'bg-blue-100' };
    }
  };

  const { icon: MedalIcon, color, bgColor } = getMedalInfo();

  return (
    <div className="bg-[#105474] rounded-2xl shadow-md p-6 flex flex-col items-center text-white">
      <div className="relative mb-4">
        {/* Position badge */}
        <div className={`absolute -top-2 -right-2 w-8 h-8 ${bgColor} rounded-full flex items-center justify-center z-10`}>
          <MedalIcon className={`${color} text-xl`} />
        </div>

        {/* Avatar */}
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-blue-100">
          <Image
            src={avatar}
            alt={`${name}'s avatar`}
            width={96}
            height={96}
            className="object-cover"
          />
        </div>
      </div>

      {/* Name */}
      <h3 className="poppins-semibold text-xl text-white mb-2">{name}</h3>

      {/* Stats */}
      <div className="w-full grid grid-cols-2 gap-2 mt-2">
        <div className="text-center p-2 bg-[#0c3f58] rounded-lg">
          <p className="poppins-bold text-white text-xl">{applications}</p>
          <p className="poppins-regular text-gray-200 text-sm">Applications</p>
        </div>
        <div className="text-center p-2 bg-[#0c3f58] rounded-lg">
          <p className="poppins-bold text-white text-xl">{points.toLocaleString()}</p>
          <p className="poppins-regular text-gray-200 text-sm">Points</p>
        </div>
      </div>
    </div>
  );
};

export default TopRankerCard;
