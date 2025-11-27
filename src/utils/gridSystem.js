/**
 * Grid System for Heatmap
 * Divides the 5km radius into a 10x10 grid.
 */

export const GRID_SIZE = 10; // 10x10 grid
export const ZONE_SIZE_METERS = 500; // Each zone is 500m x 500m

export const generateGridData = () => {
  const grid = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      // Simulate activity
      const activityLevel = Math.random(); // 0.0 to 1.0
      let intensity = 'LOW';
      if (activityLevel > 0.7) intensity = 'HIGH';
      else if (activityLevel > 0.4) intensity = 'MEDIUM';

      grid.push({
        id: `${x}-${y}`,
        x,
        y,
        activityLevel,
        intensity,
        activeUsers: Math.floor(Math.random() * 50),
        recentPosts: Math.floor(Math.random() * 20),
        trendingTopic: Math.random() > 0.8 ? '#MidnightRumor' : null,
      });
    }
  }
  return grid;
};

export const getZoneColor = intensity => {
  switch (intensity) {
    case 'HIGH':
      return 'bg-red-500/60 border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]';
    case 'MEDIUM':
      return 'bg-orange-500/40 border-orange-400/50';
    case 'LOW':
      return 'bg-blue-900/20 border-blue-800/30';
    default:
      return 'bg-gray-900/10';
  }
};
