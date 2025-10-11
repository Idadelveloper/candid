import React from 'react';

interface MultiStepProgressBarProps {
  steps: string[];
  currentStep: number;
}

const MultiStepProgressBar: React.FC<MultiStepProgressBarProps> = ({ 
  steps, 
  currentStep 
}) => {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        {steps.map((_, index) => (
          <React.Fragment key={index}>
            {/* Step circle */}
            <div 
              className={`w-6 h-6 rounded-full flex items-center justify-center ${
                index <= currentStep 
                  ? 'bg-blue-600' 
                  : 'bg-gray-300'
              }`}
            >
              {index <= currentStep && (
                <span className="text-white text-xs">✓</span>
              )}
            </div>
            
            {index < steps.length - 1 && (
              <div 
                className={`flex-1 h-1 ${
                  index < currentStep 
                    ? 'bg-blue-600' 
                    : 'bg-gray-300'
                }`}
              ></div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      {/* Step labels */}
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div 
            key={index} 
            className={`text-xs text-center ${
              index <= currentStep 
                ? 'text-blue-600 poppins-medium' 
                : 'text-gray-500 poppins-regular'
            }`}
            style={{ width: `${100 / steps.length}%` }}
          >
            {step}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiStepProgressBar;