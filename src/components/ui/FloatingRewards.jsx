import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingRewardContext = createContext();

export const useFloatingRewards = () => useContext(FloatingRewardContext);

export const FloatingRewardsProvider = ({ children }) => {
  const [rewards, setRewards] = useState([]);

  const triggerReward = useCallback((text, x, y, color = 'var(--neon-cyan)') => {
    const id = Date.now();
    // If x/y not provided, center it or randomize slightly
    const finalX = x || window.innerWidth / 2;
    const finalY = y || window.innerHeight / 2;

    setRewards(prev => [...prev, { id, text, x: finalX, y: finalY, color }]);

    // Auto remove
    setTimeout(() => {
      setRewards(prev => prev.filter(r => r.id !== id));
    }, 1000);
  }, []);

  return (
    <FloatingRewardContext.Provider value={{ triggerReward }}>
      {children}
      <FloatingRewardsOverlay rewards={rewards} />
    </FloatingRewardContext.Provider>
  );
};

const FloatingRewardsOverlay = ({ rewards }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      <AnimatePresence>
        {rewards.map(reward => (
          <motion.div
            key={reward.id}
            initial={{ opacity: 0, y: reward.y, x: reward.x, scale: 0.5 }}
            animate={{ opacity: 1, y: reward.y - 100, scale: 1.2 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute font-black text-xl font-[var(--font-header)] drop-shadow-md"
            style={{ color: reward.color, left: 0, top: 0 }} // Positioning handled by motion
          >
            {reward.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingRewardsProvider;
