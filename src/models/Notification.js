/**
 * Notification Model
 * @typedef {Object} Notification
 * @property {string} id - Unique identifier
 * @property {string} type - 'HYPE', 'REPLY', 'MILESTONE', 'FOMO', 'SYSTEM'
 * @property {string} title - Short title
 * @property {string} message - Body text
 * @property {string} priority - 'HIGH', 'MEDIUM', 'LOW'
 * @property {string} timestamp - ISO timestamp
 * @property {boolean} read - Read status
 * @property {string} link - Optional navigation link
 * @property {Object} metadata - Extra data (e.g. postId, badgeId)
 */

export const createNotification = (
  type,
  title,
  message,
  priority = 'MEDIUM',
  link = null,
  metadata = {}
) => ({
  id: crypto.randomUUID(),
  type,
  title,
  message,
  priority,
  timestamp: new Date().toISOString(),
  read: false,
  link,
  metadata,
});

export const NOTIFICATION_TYPES = {
  HYPE: 'HYPE',
  REPLY: 'REPLY',
  MILESTONE: 'MILESTONE',
  FOMO: 'FOMO',
  SYSTEM: 'SYSTEM',
};
