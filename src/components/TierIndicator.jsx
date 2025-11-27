import React from 'react';
import { Shield, Zap, Crown, Star, Hexagon } from 'lucide-react';

const TIER_CONFIG = {
  Lurker: { icon: Shield, color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-600' },
  Local: { icon: Hexagon, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-500' },
  Regular: {
    icon: Star,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-500',
  },
  Influencer: {
    icon: Zap,
    color: 'text-[var(--accent-neon)]',
    bg: 'bg-[var(--accent-neon)]/10',
    border: 'border-[var(--accent-neon)]',
  },
  Celeb: {
    icon: Crown,
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-500',
  },
};

const TierIndicator = ({ tierName, size = 'sm', showLabel = true }) => {
  const config = TIER_CONFIG[tierName] || TIER_CONFIG['Lurker'];
  const Icon = config.icon;

  const sizeClasses = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-1';
  const iconSize = size === 'sm' ? 10 : 14;

  return (
    <div
      className={`flex items-center gap-1 rounded-full border ${config.border} ${config.bg} ${config.color} ${sizeClasses} font-bold tracking-wider uppercase`}
    >
      <Icon size={iconSize} className="fill-current opacity-80" />
      {showLabel && <span>{tierName}</span>}
    </div>
  );
};

export default TierIndicator;
