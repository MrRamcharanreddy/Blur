import { TIERS } from '../data/tiers';

export const sortUsersByPoints = users => {
  return [...users].sort((a, b) => b.points - a.points);
};

export const calculateRank = (users, userId) => {
  const sorted = sortUsersByPoints(users);
  const rank = sorted.findIndex(u => u.id === userId) + 1;
  return rank > 0 ? rank : null;
};

export const getNeighborhoodRanks = (users, userId, range = 5) => {
  const sorted = sortUsersByPoints(users);
  const index = sorted.findIndex(u => u.id === userId);

  if (index === -1) return [];

  const start = Math.max(0, index - range);
  const end = Math.min(sorted.length, index + range + 1);

  return sorted.slice(start, end).map((u, i) => ({
    ...u,
    rank: start + i + 1,
  }));
};

export const simulateRankChanges = users => {
  // Randomly add points to simulate activity
  return users.map(u => {
    if (Math.random() > 0.7) {
      return { ...u, points: u.points + Math.floor(Math.random() * 50) };
    }
    return u;
  });
};
