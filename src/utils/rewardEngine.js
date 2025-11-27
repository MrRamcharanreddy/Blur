export const calculateReward = actionType => {
  const baseRewards = {
    POST: 10,
    HYPE: 2,
    COMMENT: 5,
    STREAK_BONUS: 10,
    DAILY_LOGIN: 5,
    MIDNIGHT_POST: 20,
  };

  // Variable reward logic (random bonus)
  const roll = Math.random();
  let multiplier = 1;

  if (roll > 0.95)
    multiplier = 5; // Jackpot!
  else if (roll > 0.8) multiplier = 2; // Nice bonus

  return Math.floor((baseRewards[actionType] || 0) * multiplier);
};

export const getDailyQuests = () => {
  const quests = [
    { id: 'q1', text: 'Hype 5 posts', target: 5, type: 'HYPE', reward: 50 },
    { id: 'q2', text: 'Share a rumor', target: 1, type: 'POST', reward: 100 },
    {
      id: 'q3',
      text: 'Check in during Midnight Mode',
      target: 1,
      type: 'MIDNIGHT_CHECKIN',
      reward: 200,
    },
  ];

  // In a real app, randomize these daily
  return quests;
};
