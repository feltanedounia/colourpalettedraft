
import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const stepLabels = ['Your Details', 'Your Photo', 'Analysis'];

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const percentage = ((currentStep - 1) / totalSteps) * 100;

  return (
    <div className="w-full max-w-xl mx-auto mt-8 px-4">
      <div className="relative h-2 bg-stone-200 rounded-full">
        <div
          className="absolute top-0 left-0 h-2 bg-rose-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between mt-2 text-sm text-stone-500">
        {stepLabels.map((label, index) => (
            <div key={label} className="text-center w-1/3">
                <p className={`font-semibold ${currentStep > index ? 'text-rose-500' : 'text-stone-500'}`}>
                    {label}
                </p>
            </div>
        ))}
      </div>
    </div>
  );
};
