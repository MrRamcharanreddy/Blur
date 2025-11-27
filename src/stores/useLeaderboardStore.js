import { create } from 'zustand';
import { sortUsersByPoints, simulateRankChanges } from '../utils/rankingSystem';
import { createUser } from '../models/User';

// Mock initial data
const generateMockUsers = (count = 50) => {
  return Array.from({ length: count }, () =>
    createUser({
      username: `User_${Math.floor(Math.random() * 9000) + 1000}`,
      points: Math.floor(Math.random() * 5000),
      tier: 'LOCAL', // Simplified for mock
    })
  );
};

const useLeaderboardStore = create((set, get) => ({
  users: generateMockUsers(100),
  lastUpdated: Date.now(),

  refreshLeaderboard: () => {
    const { users } = get();
    const updatedUsers = simulateRankChanges(users);
    const sortedUsers = sortUsersByPoints(updatedUsers);

    set({
      users: sortedUsers,
      lastUpdated: Date.now(),
    });
  },

  getUserRank: userId => {
    const { users } = get();
    return users.findIndex(u => u.id === userId) + 1;
  },
}));

export default useLeaderboardStore;
