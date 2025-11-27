import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 border-4 border-[var(--accent-neon)]/30 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-[var(--accent-neon)] rounded-full border-t-transparent animate-spin"></div>
      </div>
      <p className="text-gray-400 text-sm animate-pulse">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;
