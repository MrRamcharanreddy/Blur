import React, { useState } from 'react';
import { X, ShoppingBag, Zap, Ghost, Radio, Shield } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';
import toast from 'react-hot-toast';

const SHOP_ITEMS = [
  {
    id: 'GHOST_MASK',
    name: 'Ghost Mask',
    price: 100,
    currency: 'SHARDS',
    icon: <Ghost className="text-[var(--neon-fuchsia)]" />,
    desc: 'Extend anonymous posting time by 30m.',
  },
  {
    id: 'SIGNAL_BOOST',
    name: 'Signal Boost',
    price: 250,
    currency: 'SHARDS',
    icon: <Radio className="text-[var(--neon-cyan)]" />,
    desc: 'Double your broadcast radius for 1 hour.',
  },
  {
    id: 'GLITCH_BOMB',
    name: 'Glitch Bomb',
    price: 500,
    currency: 'SHARDS',
    icon: <Zap className="text-[var(--neon-lime)]" />,
    desc: 'Apply a glitch effect to all posts in your radius.',
  },
  {
    id: 'SHIELD',
    name: 'Identity Shield',
    price: 1000,
    currency: 'XP',
    icon: <Shield className="text-[var(--alert-yellow)]" />,
    desc: 'Protect your real identity from scanners.',
  },
];

const BlackMarketModal = ({ isOpen, onClose }) => {
  const { points } = useGamification(); // Assuming points = XP for now, need shards
  // Mocking shards for MVP since GamificationContext might only have points
  const [shards, setShards] = useState(350);

  const handleBuy = item => {
    if (item.currency === 'SHARDS') {
      if (shards >= item.price) {
        setShards(prev => prev - item.price);
        toast.success(`Purchased ${item.name}!`);
        // Implement actual effect logic here
      } else {
        toast.error('Insufficient Shards!');
      }
    } else {
      if (points >= item.price) {
        // performAction('SPEND_XP', item.price); // Need to implement spend logic
        toast.success(`Purchased ${item.name}!`);
      } else {
        toast.error('Insufficient XP!');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="w-full max-w-md bg-[#0a000a] border border-[var(--neon-fuchsia)] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(255,0,255,0.2)]"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-[var(--neon-fuchsia)]/20 to-transparent border-b border-[var(--neon-fuchsia)]/30 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ShoppingBag className="text-[var(--neon-fuchsia)]" />
              <h2 className="text-2xl font-black text-white font-[var(--font-header)] tracking-tighter">
                BLACK MARKET
              </h2>
            </div>
            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Wallet */}
          <div className="flex justify-between px-6 py-4 bg-black/40 border-b border-white/5">
            <div className="flex flex-col">
              <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase">
                Shards
              </span>
              <span className="text-xl font-black text-[var(--neon-cyan)] font-[var(--font-header)]">
                {shards} ⌬
              </span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-[var(--text-muted)] font-mono uppercase">
                Reputation
              </span>
              <span className="text-xl font-black text-[var(--neon-lime)] font-[var(--font-header)]">
                {points} XP
              </span>
            </div>
          </div>

          {/* Items */}
          <div className="p-4 space-y-3 max-h-[50vh] overflow-y-auto">
            {SHOP_ITEMS.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--neon-fuchsia)] transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-black/50 border border-white/10 group-hover:border-[var(--neon-fuchsia)]/50 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{item.name}</h3>
                    <p className="text-[10px] text-[var(--text-secondary)] max-w-[150px]">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleBuy(item)}
                  className="px-4 py-2 rounded-lg bg-[var(--neon-fuchsia)]/10 border border-[var(--neon-fuchsia)]/50 text-[var(--neon-fuchsia)] font-bold text-xs hover:bg-[var(--neon-fuchsia)] hover:text-black transition-all"
                >
                  {item.price} {item.currency === 'SHARDS' ? '⌬' : 'XP'}
                </button>
              </div>
            ))}
          </div>

          <div className="p-4 text-center">
            <p className="text-[10px] text-[var(--text-muted)] font-mono">
              TRANSACTIONS ARE ANONYMOUS AND FINAL.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BlackMarketModal;
