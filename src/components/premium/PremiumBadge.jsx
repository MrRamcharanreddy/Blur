import React from 'react';
import { Crown } from 'lucide-react';

const PremiumBadge = ({
  icon = <Crown size={12} />,
  label = 'PREMIUM',
  className = '',
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
                inline-flex items-center gap-1 px-2 py-0.5 rounded-full 
                bg-gradient-to-r from-amber-200 to-yellow-400 
                text-black text-[10px] font-black tracking-wider 
                shadow-[0_0_10px_rgba(251,191,36,0.4)]
                cursor-pointer hover:scale-105 transition-transform
                ${className}
            `}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
};

export default PremiumBadge;
