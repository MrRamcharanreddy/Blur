import React from 'react';

const ProgressBar = ({ progress, color = 'var(--accent-neon)', height = '4px' }) => {
  return (
    <div className="w-full bg-gray-800 rounded-full overflow-hidden" style={{ height }}>
      <div
        className="h-full transition-all duration-500 ease-out rounded-full"
        style={{ width: `${progress}%`, backgroundColor: color }}
      />
    </div>
  );
};

export default ProgressBar;
