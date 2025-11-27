export const TIERS = {
  LURKER: { name: 'Lurker', minPoints: 0, color: '#9ca3af', emoji: '👀' },
  LOCAL: { name: 'Local', minPoints: 100, color: '#cd7f32', emoji: '🥉' }, // Bronze
  CONNECTOR: { name: 'Connector', minPoints: 500, color: '#c0c0c0', emoji: '🥈' }, // Silver
  LEGEND: { name: 'Legend', minPoints: 2000, color: '#ffd700', emoji: '🥇' }, // Gold
  MYTHIC: { name: 'Mythic', minPoints: 10000, color: '#bd00ff', emoji: '👑' }, // Purple
};

/**
 * Calculate user level (1-50) based on points
 * Formula: Level = floor(sqrt(points / 10)) + 1
 * Max level: 50
 */
export const calculateLevel = points => {
  const level = Math.floor(Math.sqrt(points / 10)) + 1;
  return Math.min(50, Math.max(1, level));
};

/**
 * Calculate points needed for next level
 */
export const getPointsForNextLevel = currentLevel => {
  if (currentLevel >= 50) return null;
  const nextLevel = currentLevel + 1;
  return Math.pow(nextLevel - 1, 2) * 10;
};

export const calculateTier = points => {
  let currentTier = TIERS.LURKER;
  let nextTier = TIERS.LOCAL;

  const tiers = Object.values(TIERS);

  for (let i = 0; i < tiers.length; i++) {
    if (points >= tiers[i].minPoints) {
      currentTier = tiers[i];
      nextTier = tiers[i + 1] || null;
    }
  }

  const progress = nextTier
    ? ((points - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100
    : 100;

  return {
    current: currentTier,
    next: nextTier,
    progress: Math.min(100, Math.max(0, progress)),
  };
};
