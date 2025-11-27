import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';
import { useFloatingRewards } from './ui/FloatingRewards';

const HypeButton = ({ initialHype = 0, onHype }) => {
  const [hypeCount, setHypeCount] = useState(initialHype);
  const [isHyped, setIsHyped] = useState(false);
  const [particles, setParticles] = useState([]);
  const { triggerReward } = useFloatingRewards();

  const handleHype = e => {
    e.preventDefault();
    e.stopPropagation();

    if (!isHyped) {
      setHypeCount(prev => prev + 1);
      setIsHyped(true);
      if (onHype) onHype();

      // Trigger particles
      const newParticles = Array.from({ length: 6 }).map((_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 40,
        y: (Math.random() - 1) * 40,
        color: Math.random() > 0.5 ? 'var(--neon-cyan)' : 'var(--neon-fuchsia)',
      }));
      setParticles(newParticles);

      // Trigger Floating Reward
      triggerReward('+10 XP', e.clientX, e.clientY, 'var(--neon-lime)');

      // Haptic
      if (navigator.vibrate) navigator.vibrate(50);
    }
  };

  return (
    <button
      onClick={handleHype}
      className={`
                relative flex items - center gap - 1.5 px - 4 py - 2 rounded - xl transition - all duration - 300 font - bold text - sm overflow - visible
                ${
                  isHyped
                    ? 'bg-[rgba(255,0,0,0.1)] text-[var(--neon-fuchsia)] border border-[var(--neon-fuchsia)] shadow-[0_0_15px_rgba(255,0,255,0.3)]'
                    : 'bg-[var(--glass-panel)] border border-[var(--glass-border)] text-[var(--text-muted)] hover:text-white hover:border-white/30'
                }
`}
    >
      <div className="relative">
        <Flame
          size={18}
          className={`transition - all duration - 300 ${isHyped ? 'fill-[var(--neon-fuchsia)] text-[var(--neon-fuchsia)] drop-shadow-[0_0_8px_var(--neon-fuchsia)]' : 'text-current'} `}
        />

        {/* Particle Explosion */}
        <AnimatePresence>
          {isHyped &&
            particles.map(p => (
              <motion.div
                key={p.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 0, x: p.x, y: p.y, scale: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{ backgroundColor: p.color }}
                className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full pointer-events-none"
              />
            ))}
        </AnimatePresence>
      </div>

      <span className={`font - [var(--font - header)] ${isHyped ? 'text-glow-fuchsia' : ''} `}>
        {hypeCount}
      </span>
    </button>
  );
};

export default HypeButton;
