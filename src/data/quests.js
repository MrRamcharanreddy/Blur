/**
 * Daily & Weekly Quest Definitions
 * Reset logic: Daily quests reset at midnight, weekly on Sunday
 */

export const QUEST_TYPES = {
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MILESTONE: 'MILESTONE',
};

export const DAILY_QUESTS = [
  {
    id: 'daily_post_3',
    title: 'Share Your Voice',
    description: 'Post 3 thoughts, rumors, or secrets',
    type: QUEST_TYPES.DAILY,
    target: 3,
    progress: 0,
    action: 'POST', // Action type to track
    reward: {
      points: 50,
      badge: null,
    },
    icon: '📝',
  },
  {
    id: 'daily_hype_10',
    title: 'Spread the Hype',
    description: 'Give 10 hypes to others',
    type: QUEST_TYPES.DAILY,
    target: 10,
    progress: 0,
    action: 'HYPE',
    reward: {
      points: 30,
      badge: null,
    },
    icon: '🔥',
  },
  {
    id: 'daily_room_1',
    title: 'Secret Society',
    description: 'Join a Secret Room',
    type: QUEST_TYPES.DAILY,
    target: 1,
    progress: 0,
    action: 'JOIN_ROOM',
    reward: {
      points: 75,
      badge: null,
    },
    icon: '🔒',
  },
  {
    id: 'daily_login',
    title: 'Daily Check-in',
    description: 'Log in during Midnight Mode',
    type: QUEST_TYPES.DAILY,
    target: 1,
    progress: 0,
    action: 'MIDNIGHT_LOGIN',
    reward: {
      points: 25,
      badge: null,
    },
    icon: '🌙',
  },
];

export const WEEKLY_QUESTS = [
  {
    id: 'weekly_streak_7',
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    type: QUEST_TYPES.WEEKLY,
    target: 7,
    progress: 0,
    action: 'STREAK',
    reward: {
      points: 200,
      badge: 'WEEK_WARRIOR',
    },
    icon: '⚡',
  },
  {
    id: 'weekly_hype_100',
    title: 'Hype Master',
    description: 'Give 100 hypes this week',
    type: QUEST_TYPES.WEEKLY,
    target: 100,
    progress: 0,
    action: 'HYPE',
    reward: {
      points: 150,
      badge: null,
    },
    icon: '💯',
  },
  {
    id: 'weekly_request_5',
    title: 'Social Butterfly',
    description: 'Accept 5 Company Requests',
    type: QUEST_TYPES.WEEKLY,
    target: 5,
    progress: 0,
    action: 'ACCEPT_REQUEST',
    reward: {
      points: 175,
      badge: 'SOCIAL_BUTTERFLY',
    },
    icon: '🦋',
  },
];

export const MILESTONE_QUESTS = [
  {
    id: 'milestone_post_50',
    title: 'Storyteller',
    description: 'Share 50 posts (lifetime)',
    type: QUEST_TYPES.MILESTONE,
    target: 50,
    progress: 0,
    action: 'POST',
    reward: {
      points: 500,
      badge: 'STORYTELLER',
    },
    icon: '📚',
  },
  {
    id: 'milestone_hype_500',
    title: 'Hype Legend',
    description: 'Give 500 hypes (lifetime)',
    type: QUEST_TYPES.MILESTONE,
    target: 500,
    progress: 0,
    action: 'HYPE',
    reward: {
      points: 750,
      badge: 'HYPE_LEGEND',
    },
    icon: '👑',
  },
];

// Helper to get all active quests
export const getAllQuests = () => {
  return [...DAILY_QUESTS, ...WEEKLY_QUESTS, ...MILESTONE_QUESTS];
};

// Helper to reset daily quests
export const getResetDailyQuests = () => {
  return DAILY_QUESTS.map(quest => ({ ...quest, progress: 0, completed: false }));
};

// Helper to reset weekly quests
export const getResetWeeklyQuests = () => {
  return WEEKLY_QUESTS.map(quest => ({ ...quest, progress: 0, completed: false }));
};
