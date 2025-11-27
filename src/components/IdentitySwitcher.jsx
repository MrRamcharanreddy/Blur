import React, { useState } from 'react';
import { useIdentity } from '../context/IdentityContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Ghost } from 'lucide-react';

const IdentitySwitcher = () => {
  const { identity, toggleIdentity } = useIdentity(); // 'real' | 'anon'
  const [isGlitching, setIsGlitching] = useState(false);

  const handleToggle = () => {
    setIsGlitching(true);
    // Haptic feedback if available
    if (navigator.vibrate) navigator.vibrate(50);

    setTimeout(() => {
      toggleIdentity();
      setIsGlitching(false);
    }, 200);
  };

  return (
    <>
      {/* Full Screen Glitch Overlay */}
      <AnimatePresence>
        {isGlitching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] pointer-events-none mix-blend-difference bg-white"
          >
            <div className="absolute inset-0 animate-glitch-1 bg-red-500/20" />
            <div className="absolute inset-0 animate-glitch-2 bg-blue-500/20" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Switcher UI */}
      <button
        onClick={handleToggle}
        className={`
                    relative h-10 w-32 rounded-full border border-[var(--glass-border)]
                    backdrop-blur-md transition-all duration-300 overflow-hidden
                    ${
                      identity === 'real'
                        ? 'bg-[rgba(0,243,255,0.1)] shadow-[0_0_15px_rgba(0,243,255,0.3)] border-[var(--neon-cyan)]'
                        : 'bg-[rgba(255,0,255,0.1)] shadow-[0_0_15px_rgba(255,0,255,0.3)] border-[var(--neon-fuchsia)]'
                    }
                `}
      >
        {/* Sliding Pill */}
        <motion.div
          className={`
                        absolute top-1 bottom-1 w-14 rounded-full shadow-lg flex items-center justify-center
                        ${identity === 'real' ? 'bg-[var(--neon-cyan)]' : 'bg-[var(--neon-fuchsia)]'}
                    `}
          animate={{
            x: identity === 'real' ? 4 : 68,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {identity === 'real' ? (
            <Zap size={16} className="text-black fill-current" />
          ) : (
            <Ghost size={16} className="text-black fill-current" />
          )}
        </motion.div>

        {/* Labels */}
        <div className="absolute inset-0 flex items-center justify-between px-4 text-[10px] font-bold font-[var(--font-header)] pointer-events-none">
          <span
            className={`transition-opacity duration-300 ${identity === 'real' ? 'opacity-0' : 'text-[var(--neon-cyan)] opacity-100'}`}
          >
            REAL
          </span>
          <span
            className={`transition-opacity duration-300 ${identity === 'anon' ? 'opacity-0' : 'text-[var(--neon-fuchsia)] opacity-100'}`}
          >
            GHOST
          </span>
        </div>
      </button>
    </>
  );
};

export default IdentitySwitcher;
