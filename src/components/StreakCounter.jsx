import React from 'react';
import { useStreak } from '../context/StreakContext';
import { Flame } from 'lucide-react';

const StreakCounter = () => {
  const { streak } = useStreak();

  return (
    <div className="flex items-center gap-1 px-3 py-1 bg-orange-900/20 rounded-full border border-orange-500/30 text-orange-500">
      <Flame size={16} className={streak > 0 ? 'fill-orange-500 animate-pulse' : ''} />
      <span className="font-bold text-sm">{streak}</span>
    </div>
  );
};

export default StreakCounter;
