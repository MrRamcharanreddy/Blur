/**
 * User Model
 * @typedef {Object} User
 * @property {string} id - Unique identifier
 * @property {string} username - Display name
 * @property {string} avatar - Avatar URL or placeholder
 * @property {number} points - Total Echo Points
 * @property {string} tier - Current tier ID (LURKER, LOCAL, etc.)
 * @property {number} streak - Current daily streak
 * @property {string[]} badges - Array of unlocked badge IDs
 * @property {string} joinedAt - ISO timestamp
 * @property {boolean} isVerified - Verified status
 * @property {Object} location - Last known location (mock)
 * @property {number} location.lat
 * @property {number} location.lng
 */

export const createUser = (data = {}) => ({
  id: crypto.randomUUID(),
  username: 'Anon_' + Math.floor(Math.random() * 10000),
  avatar: null,
  points: 0,
  tier: 'LURKER',
  streak: 0,
  badges: [],
  joinedAt: new Date().toISOString(),
  isVerified: false,
  location: { lat: 0, lng: 0 },
  ...data,
});
