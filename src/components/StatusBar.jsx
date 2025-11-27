import React from 'react';
import { Zap, Battery, Shield } from 'lucide-react';
import { useGamification } from '../context/GamificationContext';

const StatusMetric = ({ icon: Icon, value, color, label }) => {
  const colorClasses = {
    cyan: 'text-[var(--neon-cyan)] border-[var(--neon-cyan)]',
    lime: 'text-[var(--neon-lime)] border-[var(--neon-lime)]',
    fuchsia: 'text-[var(--neon-fuchsia)] border-[var(--neon-fuchsia)]',
  };

  return (
    <div className="flex items-center gap-1.5">
      <Icon size={14} className={`${colorClasses[color]} drop-shadow-[0_0_8px_currentColor]`} />
      <div className="flex flex-col items-start">
        <span className={`text-sm font-black font-[var(--font-header)] ${colorClasses[color]}`}>
          {value || 0}
        </span>
        <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-wider font-mono">
          {label}
        </span>
      </div>
    </div>
  );
};

const StatusBar = () => {
  const { points } = useGamification();
  // Mock shards and rep for now - will be added to GamificationContext later
  const shards = 350;
  const rep = 42;

  return (
    <div className="flex justify-between items-center w-full px-4 py-2 bg-[rgba(0,0,0,0.6)] border-b border-[var(--glass-border)]">
      <StatusMetric icon={Zap} value={points} color="cyan" label="XP" />
      <StatusMetric icon={Battery} value={shards} color="lime" label="SHARDS" />
      <StatusMetric icon={Shield} value={rep} color="fuchsia" label="REP" />
    </div>
  );
};

export default StatusBar;
