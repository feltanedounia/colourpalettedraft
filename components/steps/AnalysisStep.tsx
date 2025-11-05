
import React from 'react';

export const AnalysisStep: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 h-64">
      <div className="w-16 h-16 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin mb-6"></div>
      <h2 className="text-3xl font-bold text-stone-800 mb-2">Analyzing...</h2>
      <p className="text-stone-600">Our AI is discovering your perfect palette. This may take a moment.</p>
    </div>
  );
};
