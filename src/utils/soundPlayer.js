/**
 * Sound Player Utility
 * Plays audio feedback for user actions
 * Gracefully handles errors if audio is blocked by browser
 */

const SOUNDS = {
  HYPE: '/sounds/hype.mp3',
  LEVEL_UP: '/sounds/level-up.mp3',
  NOTIFICATION: '/sounds/notification.mp3',
};

// Volume control (0.0 to 1.0)
const DEFAULT_VOLUME = 0.5;

// Cache audio elements for better performance
const audioCache = {};

/**
 * Preload audio files
 */
export const preloadSounds = () => {
  Object.entries(SOUNDS).forEach(([key, path]) => {
    const audio = new Audio(path);
    audio.volume = DEFAULT_VOLUME;
    audio.preload = 'auto';
    audioCache[key] = audio;
  });
};

/**
 * Play a sound effect
 * @param {string} soundType - Type of sound (HYPE, LEVEL_UP, NOTIFICATION)
 * @param {number} volume - Volume level (0.0 to 1.0), defaults to 0.5
 */
export const playSound = (soundType, volume = DEFAULT_VOLUME) => {
  try {
    // Get or create audio element
    let audio = audioCache[soundType];

    if (!audio) {
      const soundPath = SOUNDS[soundType];
      if (!soundPath) {
        console.warn(`Sound type "${soundType}" not found`);
        return;
      }

      audio = new Audio(soundPath);
      audioCache[soundType] = audio;
    }

    // Reset to beginning if already playing
    audio.currentTime = 0;
    audio.volume = Math.min(Math.max(volume, 0), 1); // Clamp between 0-1

    // Play with error handling
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise.catch(error => {
        // Silently fail if autoplay is blocked
        console.debug('Audio playback prevented:', error.message);
      });
    }
  } catch (error) {
    // Gracefully handle any errors
    console.debug('Sound playback error:', error.message);
  }
};

/**
 * Play hype sound effect
 */
export const playHypeSound = () => {
  playSound('HYPE', 0.4);
};

/**
 * Play level up sound effect
 */
export const playLevelUpSound = () => {
  playSound('LEVEL_UP', 0.6);
};

/**
 * Play notification sound effect
 */
export const playNotificationSound = () => {
  playSound('NOTIFICATION', 0.3);
};

/**
 * Set global volume for all sounds
 * @param {number} volume - Volume level (0.0 to 1.0)
 */
export const setGlobalVolume = volume => {
  Object.values(audioCache).forEach(audio => {
    audio.volume = Math.min(Math.max(volume, 0), 1);
  });
};

/**
 * Mute all sounds
 */
export const muteAll = () => {
  Object.values(audioCache).forEach(audio => {
    audio.muted = true;
  });
};

/**
 * Unmute all sounds
 */
export const unmuteAll = () => {
  Object.values(audioCache).forEach(audio => {
    audio.muted = false;
  });
};

// Preload sounds on module load
if (typeof window !== 'undefined') {
  // Delay preload slightly to not block initial render
  setTimeout(preloadSounds, 1000);
}

export default {
  playSound,
  playHypeSound,
  playLevelUpSound,
  playNotificationSound,
  setGlobalVolume,
  muteAll,
  unmuteAll,
  preloadSounds,
};
