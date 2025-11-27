import React from 'react';
import { Trophy, Medal, ArrowUp, ArrowDown, Minus } from 'lucide-react';

const LeaderboardRow = ({ user, rank, isCurrentUser }) => {
  const getRankIcon = r => {
    if (r === 1) return <Trophy size={20} className="text-yellow-400" />;
    if (r === 2) return <Medal size={20} className="text-gray-300" />;
    if (r === 3) return <Medal size={20} className="text-orange-400" />;
    return <span className="font-bold text-gray-500 w-5 text-center">{r}</span>;
  };

  // Mock rank change for demo
  const [trendIcon] = React.useState(() => {
    const rand = Math.random();
    if (rand > 0.8) return <ArrowUp size={12} className="text-green-500" />;
    if (rand < 0.2) return <ArrowDown size={12} className="text-red-500" />;
    return <Minus size={12} className="text-gray-600" />;
  });

  return (
    <div
      className={`flex items-center justify-between p-3 rounded-lg mb-2 transition-all ${
        isCurrentUser
          ? 'bg-gradient-to-r from-[var(--accent-neon)]/10 to-[var(--accent-blue)]/10 border border-[var(--accent-neon)]/30'
          : 'bg-[var(--bg-surface)] border border-transparent hover:border-gray-700'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center justify-center w-8">
          {getRankIcon(rank)}
          <div className="mt-1">{trendIcon}</div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-lg">
            {user.avatar || '👤'}
          </div>
          <div>
            <h3
              className={`font-bold text-sm ${isCurrentUser ? 'text-[var(--accent-neon)]' : 'text-white'}`}
            >
              {user.username} {isCurrentUser && '(You)'}
            </h3>
            <span className="text-[10px] text-gray-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-gray-800">
              {user.tier}
            </span>
          </div>
        </div>
      </div>

      <div className="text-right">
        <div className="font-bold text-[var(--accent-neon)]">{user.points.toLocaleString()}</div>
        <div className="text-[10px] text-gray-500">Echo Points</div>
      </div>
    </div>
  );
};

export default LeaderboardRow;
