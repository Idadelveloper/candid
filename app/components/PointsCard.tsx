import React from 'react';
import { IconType } from 'react-icons';

interface PointsCardProps {
  value: number;
  label: string;
  icon: IconType;
  iconColor?: string;
}

const PointsCard: React.FC<PointsCardProps> = ({
  value,
  label,
  icon: Icon,
  iconColor = 'text-blue-600'
}) => {
  return (
    <div className="bg-[#1A7FAE] rounded-lg shadow-md p-6 flex items-center">
      <div className={`${iconColor} text-4xl mr-4`}>
        <Icon />
      </div>
      <div>
        <h2 className="poppins-bold text-4xl text-white">{value.toLocaleString()}</h2>
        <p className="poppins-medium text-white">{label}</p>
      </div>
    </div>
  );
};

export default PointsCard;
