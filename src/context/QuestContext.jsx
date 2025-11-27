import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  DAILY_QUESTS,
  WEEKLY_QUESTS,
  MILESTONE_QUESTS,
  getResetDailyQuests,
  getResetWeeklyQuests,
} from '../data/quests';
import { Quest } from '../models/Quest';
import { storage } from '../utils/storageManager';
import { useGamification } from './GamificationContext';
import { useNotification } from './NotificationContext';

const QuestContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useQuests = () => useContext(QuestContext);

export const QuestProvider = ({ children }) => {
  const [quests, setQuests] = useState([]);
  const { addPoints } = useGamification();
  const { notify } = useNotification();

  // Reset daily quests
  const resetDailyQuests = useCallback(async () => {
    const reset = getResetDailyQuests().map(q => new Quest(q));
    setQuests(prev => {
      const nonDaily = prev.filter(q => q.type !== 'DAILY');
      return [...nonDaily, ...reset];
    });
    const now = new Date().toISOString();
    await storage.user.set('quest_last_reset', now);
    console.log('📋 Daily quests reset');
  }, []);

  // Reset weekly quests
  const resetWeeklyQuests = useCallback(async () => {
    const reset = getResetWeeklyQuests().map(q => new Quest(q));
    setQuests(prev => {
      const nonWeekly = prev.filter(q => q.type !== 'WEEKLY');
      return [...nonWeekly, ...reset];
    });
    console.log('📋 Weekly quests reset');
  }, []);

  // Check if quests need to be reset
  const checkResetNeeded = useCallback(
    lastResetDate => {
      const now = new Date();
      const lastDate = new Date(lastResetDate);

      // Reset daily quests if it's a new day
      const isDifferentDay = now.toDateString() !== lastDate.toDateString();
      if (isDifferentDay) {
        resetDailyQuests();
      }

      // Reset weekly quests if it's a new week (Sunday)
      const isDifferentWeek = now.getDay() === 0 && lastDate.getDay() !== 0;
      if (isDifferentWeek) {
        resetWeeklyQuests();
      }
    },
    [resetDailyQuests, resetWeeklyQuests]
  );

  // Initialize quests from storage
  useEffect(() => {
    const loadQuests = async () => {
      const stored = await storage.user.get('quests');
      const storedLastReset = await storage.user.get('quest_last_reset');

      if (stored && storedLastReset) {
        setQuests(stored.map(q => Quest.fromJSON(q)));
        checkResetNeeded(storedLastReset);
      } else {
        // First time - initialize all quests
        const allQuests = [
          ...DAILY_QUESTS.map(q => new Quest(q)),
          ...WEEKLY_QUESTS.map(q => new Quest(q)),
          ...MILESTONE_QUESTS.map(q => new Quest(q)),
        ];
        setQuests(allQuests);
        const now = new Date().toISOString();
        await storage.user.set(
          'quests',
          allQuests.map(q => q.toJSON())
        );
        await storage.user.set('quest_last_reset', now);
      }
    };
    loadQuests();
  }, [checkResetNeeded]);

  // Track quest progress
  const trackAction = useCallback(
    (actionType, amount = 1) => {
      setQuests(prev => {
        const updated = prev.map(quest => {
          if (quest.action === actionType && !quest.completed) {
            const newQuest = new Quest(quest.toJSON());
            newQuest.incrementProgress(amount);

            // Notify if just completed
            if (newQuest.isCompleted() && !quest.completed) {
              notify('MILESTONE', '✅ Quest Complete!', `You completed: ${newQuest.title}`, 'HIGH');
            }

            return newQuest;
          }
          return quest;
        });

        // Save to storage
        storage.user.set(
          'quests',
          updated.map(q => q.toJSON())
        );
        return updated;
      });
    },
    [notify]
  );

  // Claim quest reward
  const claimReward = useCallback(
    questId => {
      setQuests(prev => {
        const updated = prev.map(quest => {
          if (quest.id === questId && quest.isCompleted() && !quest.claimedAt) {
            const newQuest = new Quest(quest.toJSON());
            const reward = newQuest.claimReward();

            // Give rewards
            addPoints(reward.points);
            notify('MILESTONE', '🎁 Reward Claimed!', `+${reward.points} Echo Points`, 'HIGH');

            return newQuest;
          }
          return quest;
        });

        storage.user.set(
          'quests',
          updated.map(q => q.toJSON())
        );
        return updated;
      });
    },
    [addPoints, notify]
  );

  // Get quests by type
  const getDailyQuests = useCallback(() => {
    return quests.filter(q => q.type === 'DAILY');
  }, [quests]);

  const getWeeklyQuests = useCallback(() => {
    return quests.filter(q => q.type === 'WEEKLY');
  }, [quests]);

  const getMilestoneQuests = useCallback(() => {
    return quests.filter(q => q.type === 'MILESTONE');
  }, [quests]);

  // Get completion stats
  const getCompletionStats = useCallback(() => {
    const daily = getDailyQuests();
    const completed = daily.filter(q => q.completed).length;
    return {
      completed,
      total: daily.length,
      percentage: daily.length > 0 ? Math.round((completed / daily.length) * 100) : 0,
    };
  }, [getDailyQuests]);

  return (
    <QuestContext.Provider
      value={{
        quests,
        trackAction,
        claimReward,
        getDailyQuests,
        getWeeklyQuests,
        getMilestoneQuests,
        getCompletionStats,
      }}
    >
      {children}
    </QuestContext.Provider>
  );
};
