import React from 'react';
import { motion } from 'framer-motion';
import { Battery, SprayCan, Users } from 'lucide-react';

const TacticalRadar = ({ pois = [], onCollect, radius = 1000 }) => {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      {/* Radar Container */}
      <div className="absolute inset-0 rounded-full border border-[var(--glass-border)] bg-[rgba(0,0,0,0.8)] overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.1)]">
        {/* Grid Lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[var(--neon-cyan)]" />
          <div className="absolute top-0 left-1/2 w-[1px] h-full bg-[var(--neon-cyan)]" />
        </div>

        {/* Concentric Circles */}
        {[0.25, 0.5, 0.75, 1].map((scale, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 rounded-full border border-[var(--neon-cyan)] opacity-20 -translate-x-1/2 -translate-y-1/2"
            style={{ width: `${scale * 100}%`, height: `${scale * 100}%` }}
          />
        ))}

        {/* Scanning Line */}
        <div className="absolute inset-0 animate-[spin_4s_linear_infinite] origin-center pointer-events-none">
          <div
            className="w-1/2 h-1/2 bg-gradient-to-l from-[var(--neon-cyan-dim)] to-transparent opacity-30 origin-bottom-right transform translate-x-full"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
          />
          <div className="absolute top-1/2 left-1/2 w-[50%] h-[2px] bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)] origin-left" />
        </div>

        {/* User (Center) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white] animate-pulse" />
          <div className="absolute inset-0 w-4 h-4 bg-[var(--neon-cyan)] rounded-full animate-ping opacity-50" />
        </div>

        {/* POIs */}
        {pois.map(obj => {
          // Convert polar to cartesian for CSS positioning
          // angle in degrees, distance 0-1
          const angleRad = (obj.angle - 90) * (Math.PI / 180); // -90 to start from top
          const x = 50 + Math.cos(angleRad) * obj.distance * 50;
          const y = 50 + Math.sin(angleRad) * obj.distance * 50;

          return (
            <motion.div
              key={obj.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer group"
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={e => onCollect && onCollect(obj.id, e.clientX, e.clientY)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              {obj.type === 'SHARD' && (
                <div className="relative">
                  <Battery
                    size={24}
                    className="text-[var(--neon-lime)] drop-shadow-[0_0_8px_var(--neon-lime)] animate-pulse"
                  />
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[8px] font-mono text-[var(--neon-lime)] opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-1 rounded whitespace-nowrap pointer-events-none">
                    SHARD (+10)
                  </span>
                </div>
              )}
              {obj.type === 'DROP' && (
                <div className="relative">
                  <SprayCan
                    size={24}
                    className="text-[var(--neon-fuchsia)] drop-shadow-[0_0_8px_var(--neon-fuchsia)]"
                  />
                  <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[8px] font-mono text-[var(--neon-fuchsia)] opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-1 rounded whitespace-nowrap pointer-events-none">
                    DROP (+50)
                  </span>
                </div>
              )}
              {obj.type === 'REQUEST' && (
                <div className="relative">
                  <div className="p-1 rounded-full bg-[var(--primary)]/20 border border-[var(--primary)] animate-pulse">
                    <Users
                      size={16}
                      className="text-[var(--primary)] drop-shadow-[0_0_8px_var(--primary)]"
                    />
                  </div>
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-1 rounded whitespace-nowrap pointer-events-none z-50">
                    {obj.title} ({obj.author})
                  </span>
                </div>
              )}
              {obj.type === 'ENEMY' && (
                <div className="w-3 h-3 bg-[var(--alert-red)] rounded-full shadow-[0_0_10px_var(--alert-red)] animate-pulse" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Range Indicator */}
      <div className="absolute bottom-2 right-2 text-[10px] font-mono text-[var(--neon-cyan)]">
        R: {radius}m
      </div>
    </div>
  );
};

export default TacticalRadar;
