import React from 'react';
import { Lock } from 'lucide-react';

const BadgeCard = ({ badge, isUnlocked, onClick }) => {
  const getRarityColor = rarity => {
    switch (rarity) {
      case 'COMMON':
        return 'border-gray-600 text-gray-400';
      case 'RARE':
        return 'border-blue-500 text-blue-400';
      case 'EPIC':
        return 'border-purple-500 text-purple-400';
      case 'LEGENDARY':
        return 'border-yellow-500 text-yellow-400';
      default:
        return 'border-gray-600';
    }
  };

  return (
    <div
      onClick={onClick}
      className={`relative aspect-square rounded-xl border-2 flex flex-col items-center justify-center p-2 cursor-pointer transition-all transform hover:scale-105 ${
        isUnlocked
          ? `${getRarityColor(badge.rarity)} bg-gray-900`
          : 'border-gray-800 bg-black opacity-50 grayscale'
      }`}
    >
      <div className="text-3xl mb-2">
        {isUnlocked ? badge.icon : <Lock size={24} className="text-gray-600" />}
      </div>
      <div className="text-[10px] font-bold text-center leading-tight">{badge.name}</div>

      {/* Rarity Indicator */}
      {isUnlocked && (
        <div
          className={`absolute top-1 right-1 w-2 h-2 rounded-full ${getRarityColor(badge.rarity).replace('text-', 'bg-').split(' ')[0]}`}
        />
      )}
    </div>
  );
};

export default BadgeCard;
