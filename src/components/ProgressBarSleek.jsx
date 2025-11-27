import React from 'react';

const ProgressBarSleek = ({ progress = 0, max = 100, className = '', onComplete }) => {
  const percentage = (progress / max) * 100;
  const isComplete = progress >= max;

  React.useEffect(() => {
    if (isComplete && onComplete) {
      onComplete();
    }
  }, [isComplete, onComplete]);

  return (
    <div className={`relative ${className}`}>
      {/* Track */}
      <div className="h-1 bg-black/50 rounded-full overflow-hidden">
        {/* Fill */}
        <div
          className={`h-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-fuchsia)] transition-all duration-300 ${
            isComplete ? 'animate-border-flash' : ''
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Percentage text */}
      <div className="mt-1 flex justify-between items-center">
        <span className="text-[10px] font-mono text-[var(--text-muted)]">
          {progress}/{max}
        </span>
        {isComplete && (
          <span className="text-[10px] font-black text-[var(--neon-lime)] animate-pulse">
            ✓ COMPLETE
          </span>
        )}
      </div>
    </div>
  );
};

export default ProgressBarSleek;
