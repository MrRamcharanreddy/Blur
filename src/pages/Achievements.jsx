import React, { useState } from 'react';
import { useIdentity } from '../context/IdentityContext';
import { BADGES } from '../data/badges';
import BadgeCard from '../components/BadgeCard';
import { Medal, X } from 'lucide-react';
import Confetti from 'react-confetti';

const Achievements = () => {
  const { profile } = useIdentity();
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Mock unlocked badges if profile doesn't have them yet
  const unlockedBadgeIds = profile?.badges || ['FIRST_POST'];

  const allBadges = Object.values(BADGES);
  const unlockedCount = unlockedBadgeIds.length;
  const totalCount = allBadges.length;
  const progress = Math.round((unlockedCount / totalCount) * 100);

  const handleBadgeClick = (badge, isUnlocked) => {
    setSelectedBadge({ ...badge, isUnlocked });
    if (isUnlocked) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-black p-4 pb-24">
      {showConfetti && <Confetti numberOfPieces={200} recycle={false} />}

      <header className="mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Medal className="text-yellow-400" /> Achievements
        </h1>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>
              {unlockedCount}/{totalCount} Unlocked
            </span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4">
        {allBadges.map(badge => (
          <BadgeCard
            key={badge.id}
            badge={badge}
            isUnlocked={unlockedBadgeIds.includes(badge.id)}
            onClick={() => handleBadgeClick(badge, unlockedBadgeIds.includes(badge.id))}
          />
        ))}
      </div>

      {/* Detail Modal */}
      {selectedBadge && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedBadge(null)}
        >
          <div
            className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-xs w-full relative animate-in fade-in zoom-in duration-200"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBadge(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div
                className={`text-6xl mb-4 ${!selectedBadge.isUnlocked && 'grayscale opacity-50'}`}
              >
                {selectedBadge.isUnlocked ? (
                  selectedBadge.icon
                ) : (
                  <Lock size={48} className="text-gray-600" />
                )}
              </div>

              <h3 className="text-xl font-bold text-white mb-1">{selectedBadge.name}</h3>
              <span
                className={`text-xs px-2 py-0.5 rounded mb-4 border ${
                  selectedBadge.rarity === 'LEGENDARY'
                    ? 'border-yellow-500 text-yellow-400 bg-yellow-500/10'
                    : selectedBadge.rarity === 'EPIC'
                      ? 'border-purple-500 text-purple-400 bg-purple-500/10'
                      : selectedBadge.rarity === 'RARE'
                        ? 'border-blue-500 text-blue-400 bg-blue-500/10'
                        : 'border-gray-600 text-gray-400 bg-gray-800'
                }`}
              >
                {selectedBadge.rarity}
              </span>

              <p className="text-gray-300 text-sm">{selectedBadge.description}</p>

              {!selectedBadge.isUnlocked && (
                <div className="mt-4 text-xs text-gray-500 bg-gray-800 px-3 py-2 rounded w-full">
                  🔒 Locked. Keep exploring to unlock!
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Achievements;
