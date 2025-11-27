import React from 'react';

const LoadingSkeleton = ({ type = 'post', count = 3 }) => {
  if (type === 'post') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-4 animate-pulse">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-700 rounded-full"></div>
              <div className="flex-1">
                <div className="h-3 bg-gray-700 rounded w-24 mb-2"></div>
                <div className="h-2 bg-gray-800 rounded w-16"></div>
              </div>
            </div>
            <div className="space-y-2 mb-3">
              <div className="h-3 bg-gray-700 rounded w-full"></div>
              <div className="h-3 bg-gray-700 rounded w-5/6"></div>
            </div>
            <div className="flex gap-4">
              <div className="h-8 bg-gray-800 rounded-full w-20"></div>
              <div className="h-8 bg-gray-800 rounded-full w-20"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'leaderboard') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-4 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-gray-700 rounded"></div>
                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                <div className="h-3 bg-gray-700 rounded w-24"></div>
              </div>
              <div className="h-3 bg-gray-700 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'request') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-5 animate-pulse">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-700 rounded-xl"></div>
              <div className="flex-1">
                <div className="h-3 bg-gray-700 rounded w-32 mb-2"></div>
                <div className="h-2 bg-gray-800 rounded w-20"></div>
              </div>
            </div>
            <div className="h-3 bg-gray-700 rounded w-full mb-3"></div>
            <div className="flex justify-between items-center">
              <div className="h-2 bg-gray-800 rounded w-24"></div>
              <div className="h-8 bg-gray-700 rounded-xl w-20"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'room') {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="card p-6 animate-pulse">
            <div className="flex justify-between items-start mb-3">
              <div className="h-4 bg-gray-700 rounded w-40"></div>
              <div className="h-5 bg-gray-800 rounded w-12"></div>
            </div>
            <div className="flex gap-4">
              <div className="h-3 bg-gray-800 rounded w-16"></div>
              <div className="h-3 bg-gray-800 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default card skeleton
  return (
    <div className="card p-4 animate-pulse">
      <div className="h-4 bg-gray-700 rounded w-3/4 mb-3"></div>
      <div className="h-3 bg-gray-800 rounded w-full mb-2"></div>
      <div className="h-3 bg-gray-800 rounded w-5/6"></div>
    </div>
  );
};

export default LoadingSkeleton;
