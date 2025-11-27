import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storageManager';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';

const StreakContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useStreak = () => useContext(StreakContext);

export const StreakProvider = ({ children }) => {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const checkStreak = async () => {
      const savedStreak = (await storage.user.get('streak')) || 0;
      const savedLastLogin = await storage.user.get('lastLogin');

      const today = dayjs().startOf('day');
      const last = savedLastLogin ? dayjs(savedLastLogin).startOf('day') : null;

      if (last) {
        const diff = today.diff(last, 'day');
        if (diff === 1) {
          // Streak continues
          setStreak(savedStreak);
        } else if (diff > 1) {
          // Streak broken
          setStreak(0);
          await storage.user.set('streak', 0);
          toast.error('Streak Broken! Login daily to keep it.', { icon: '🔥' });
        } else {
          // Same day login
          setStreak(savedStreak);
        }
      } else {
        // First login
        setStreak(1);
        await storage.user.set('streak', 1);
      }

      await storage.user.set('lastLogin', dayjs().toISOString());
    };
    checkStreak();
  }, []);

  return <StreakContext.Provider value={{ streak }}>{children}</StreakContext.Provider>;
};
