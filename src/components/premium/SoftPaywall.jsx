import React from 'react';
import { Lock } from 'lucide-react';

const SoftPaywall = ({
  children,
  isLocked = true,
  blurAmount = 'blur-sm',
  title = 'Premium Feature',
  description = 'Unlock to view full details',
  onUnlock,
}) => {
  if (!isLocked) return children;

  return (
    <div className="relative overflow-hidden rounded-xl group">
      {/* Blurred Content */}
      <div
        className={`pointer-events-none select-none ${blurAmount} opacity-50 transition-all duration-500`}
      >
        {children}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-transparent to-black/80 z-10 p-4 text-center">
        <div className="bg-gray-900/90 backdrop-blur-md p-4 rounded-2xl border border-amber-500/30 shadow-2xl transform transition-transform group-hover:scale-105">
          <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-2 text-amber-400">
            <Lock size={20} />
          </div>
          <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
          <p className="text-gray-400 text-xs mb-3">{description}</p>
          <button
            onClick={onUnlock}
            className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-xs font-bold py-2 px-6 rounded-full hover:shadow-[0_0_15px_rgba(251,191,36,0.5)] transition-all"
          >
            Unlock
          </button>
        </div>
      </div>
    </div>
  );
};

export default SoftPaywall;
