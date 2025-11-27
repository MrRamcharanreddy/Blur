import { createNotification } from '../models/Notification';

export const checkMilestones = (user, prevUser) => {
  const notifications = [];

  // Hype Milestones
  if (user.points >= 100 && prevUser.points < 100) {
    notifications.push(
      createNotification(
        'MILESTONE',
        '💯 Hype Beast!',
        'You reached 100 Echo Points. Keep it up!',
        'HIGH',
        '/profile'
      )
    );
  }

  // Tier Changes
  if (user.tier !== prevUser.tier) {
    notifications.push(
      createNotification(
        'MILESTONE',
        '🚀 Level Up!',
        `You are now a ${user.tier}!`,
        'HIGH',
        '/profile'
      )
    );
  }

  return notifications;
};

export const checkFOMOTriggers = () => {
  const hour = new Date().getHours();

  // 9 PM Warning
  if (hour === 21) {
    return createNotification(
      'FOMO',
      '🌙 Midnight Approaches',
      'Midnight Mode starts in 1 hour. Get ready.',
      'MEDIUM',
      '/midnight'
    );
  }

  return null;
};
