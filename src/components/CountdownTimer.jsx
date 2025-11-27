import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { getNextMidnightStart, isMidnightMode } from '../utils/timeChecker';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const [isMidnight, setIsMidnight] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = dayjs();
      const midnight = isMidnightMode();
      setIsMidnight(midnight);

      let target;
      if (midnight) {
        // Count down to end (1 AM)
        target = dayjs().hour(1).minute(0).second(0);
        if (now.hour() >= 22) target = target.add(1, 'day'); // If 23:00, end is tomorrow 1 AM
        // Wait, if it's 23:00, end is tomorrow 01:00. If it's 00:30, end is today 01:00.
        if (now.hour() >= 22) target = dayjs().add(1, 'day').hour(1).minute(0).second(0);
        else target = dayjs().hour(1).minute(0).second(0);
      } else {
        // Count down to start (10 PM)
        target = getNextMidnightStart();
      }

      const diff = target.diff(now);
      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${h}h ${m}m ${s}s`);
    };

    const interval = setInterval(updateTimer, 1000);
    updateTimer();
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`text-center p-3 rounded-lg mb-4 border ${
        isMidnight ? 'bg-purple-900/20 border-purple-500/30' : 'bg-gray-900/50 border-gray-800'
      }`}
    >
      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">
        {isMidnight ? 'Midnight Mode Active' : 'Midnight Mode Starts In'}
      </p>
      <p
        className={`text-2xl font-mono font-bold ${
          isMidnight ? 'text-[var(--accent-neon)] animate-pulse' : 'text-gray-300'
        }`}
      >
        {timeLeft}
      </p>
    </div>
  );
};

export default CountdownTimer;
