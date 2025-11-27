import React, { useState, useEffect } from 'react';
import { AlertTriangle, Battery, Radio, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const alerts = [
  {
    id: 1,
    type: 'viral',
    icon: AlertTriangle,
    message: 'POST @SARAHJ IS 5 HYPES FROM REGIONAL SURGE!',
    color: 'cyan',
    bgColor: 'rgba(0, 243, 255, 0.1)',
    borderColor: 'var(--neon-cyan)',
    link: '/',
  },
  {
    id: 2,
    type: 'shard',
    icon: Battery,
    message: 'SHARD DROP DETECTED! 2:15 REMAINING - 0.5KM AWAY',
    color: 'lime',
    bgColor: 'rgba(57, 255, 20, 0.1)',
    borderColor: 'var(--neon-lime)',
    link: '/map',
    progress: 65,
  },
  {
    id: 3,
    type: 'event',
    icon: Radio,
    message: 'VIRAL EVENT AT THE SPHERE IN 10 MINUTES!',
    color: 'fuchsia',
    bgColor: 'rgba(255, 0, 255, 0.1)',
    borderColor: 'var(--neon-fuchsia)',
    link: '/midnight',
  },
];

const LiveSignal = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const currentAlert = alerts[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % alerts.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleClick = () => {
    if (currentAlert.link) {
      navigate(currentAlert.link);
    }
  };

  const Icon = currentAlert.icon;

  return (
    <div
      onClick={handleClick}
      className="relative overflow-hidden cursor-pointer group"
      style={{
        background: currentAlert.bgColor,
        border: `1px solid ${currentAlert.borderColor}`,
        borderRadius: '16px',
        boxShadow: `0 0 20px ${currentAlert.bgColor}`,
      }}
    >
      {/* Pulsing border animation */}
      <div
        className="absolute inset-0 rounded-2xl opacity-50 animate-border-flash pointer-events-none"
        style={{
          border: `2px solid ${currentAlert.borderColor}`,
        }}
      />

      <div className="relative p-4 flex items-center gap-3">
        {/* Icon */}
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center animate-neon-pulse"
          style={{
            background: currentAlert.bgColor,
            border: `2px solid ${currentAlert.borderColor}`,
          }}
        >
          <Icon size={20} className={`text-[${currentAlert.borderColor}]`} />
        </div>

        {/* Message */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
              ⚠️ LIVE SIGNAL
            </span>
            {currentAlert.progress && (
              <span className="text-[9px] font-mono text-[var(--alert-yellow)]">
                {currentAlert.progress}% TIME LEFT
              </span>
            )}
          </div>
          <p className="text-sm font-bold font-[var(--font-header)] text-white leading-tight">
            {currentAlert.message}
          </p>
          {currentAlert.progress && (
            <div className="mt-2 h-1 bg-black/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[var(--neon-lime)] to-[var(--alert-red)] transition-all duration-1000"
                style={{ width: `${currentAlert.progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Arrow */}
        <ArrowRight
          size={20}
          className="text-white opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
        />
      </div>

      {/* Progress dots */}
      <div className="absolute bottom-2 right-4 flex gap-1">
        {alerts.map((_, idx) => (
          <div
            key={idx}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              idx === currentIndex ? 'bg-white w-4' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default LiveSignal;
