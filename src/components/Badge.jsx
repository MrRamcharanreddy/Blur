import React from 'react';

const Badge = ({ tier, level, size = 'md', showLevel = true }) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
  };

  const tierGradients = {
    Lurker: 'from-gray-600 to-gray-700',
    Local: 'from-orange-600 to-orange-700',
    Connector: 'from-gray-400 to-gray-500',
    Legend: 'from-yellow-500 to-yellow-600',
    Mythic: 'from-purple-600 to-purple-700',
  };

  const tierName = tier?.name || 'Lurker';
  const tierEmoji = tier?.emoji || '👀';
  const gradient = tierGradients[tierName] || tierGradients['Lurker'];

  return (
    <div className="flex items-center gap-2">
      {showLevel && level && (
        <div
          className={`${sizeClasses[size]} font-black bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-black rounded-lg shadow-lg flex items-center gap-1`}
        >
          <span>LVL</span>
          <span>{level}</span>
        </div>
      )}
      <div
        className={`${sizeClasses[size]} font-bold bg-gradient-to-r ${gradient} text-white rounded-lg shadow-lg flex items-center gap-1.5`}
      >
        <span>{tierEmoji}</span>
        <span>{tierName}</span>
      </div>
    </div>
  );
};

export default Badge;
