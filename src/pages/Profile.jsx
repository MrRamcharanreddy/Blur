import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGamification } from '../context/GamificationContext';
import { useIdentity } from '../context/IdentityContext';
import { useStreak } from '../context/StreakContext';
import ProgressBar from '../components/ProgressBar';
import { Shield, Zap, Trophy, Medal, Edit2, User, Settings, TrendingUp } from 'lucide-react';
import TierIndicator from '../components/TierIndicator';
import SoftPaywall from '../components/premium/SoftPaywall';
import PremiumModal from '../components/premium/PremiumModal';

const Profile = () => {
  const { points, tier, nextTier, progress, badges } = useGamification();
  const { toggleMode, mode, user, profile } = useIdentity();
  const { streak } = useStreak();
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  if (!user) return <div className="p-10 text-center text-gray-500">Please log in.</div>;

  return (
    <div className="pb-24 pt-8 px-4 max-w-md mx-auto min-h-screen">
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        triggerFeature="Advanced Analytics"
      />

      {/* Header Card */}
      <div className="bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-[24px] text-center py-8 relative overflow-hidden mb-6 shadow-[var(--shadow-neon)]">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)]"></div>

        <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 border-4 border-[var(--glass-border)] shadow-xl relative">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center text-3xl font-black text-black overflow-hidden">
            {profile?.photoURL ? (
              <img src={profile.photoURL} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              user?.email?.[0]?.toUpperCase() || 'A'
            )}
          </div>
          <div className="absolute bottom-0 right-0 bg-black rounded-full p-1">
            <div className="bg-gray-800 rounded-full p-1.5 border border-gray-700">
              <Edit2 size={12} className="text-gray-400" />
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] mb-1">
          {profile?.username || 'Anonymous'}
        </h2>
        <div className="flex items-center justify-center gap-2 mb-4">
          <TierIndicator tierName={tier.name} size="md" />
          {profile?.isPremium && (
            <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-black text-[10px] font-black px-2 py-0.5 rounded-full">
              PREMIUM
            </span>
          )}
        </div>

        <div className="flex justify-center gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--primary)]">
              {points}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
              Echo Points
            </div>
          </div>
          <div className="w-px bg-[var(--glass-border)]"></div>
          <div className="text-center">
            <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] flex items-center gap-1 justify-center">
              {streak} <Zap size={14} className="fill-[var(--accent)]" />
            </div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
              Day Streak
            </div>
          </div>
        </div>

        <div className="px-8">
          <div className="flex justify-between text-xs text-[var(--text-secondary)] mb-2">
            <span className="font-bold">{tier.name}</span>
            <span className="font-bold">{nextTier ? nextTier.name : 'Max Level'}</span>
          </div>
          <ProgressBar progress={progress} color={tier.color} height="8px" />
          <p className="text-[10px] text-[var(--text-muted)] mt-2 font-medium">
            {nextTier
              ? `${Math.round(nextTier.minPoints - points)} points to ${nextTier.name}`
              : '🎉 Legend Status!'}
          </p>
        </div>
      </div>

      {/* Premium Analytics (Soft Paywall) */}
      <div className="mb-6">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-blue-400" /> Post Performance
        </h3>

        <SoftPaywall
          isLocked={!profile?.isPremium}
          title="Unlock Advanced Analytics"
          description="See who viewed your profile and detailed post stats."
          onUnlock={() => setShowPremiumModal(true)}
        >
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Profile Views (7d)</span>
              <span className="text-white font-bold">142</span>
            </div>
            <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[70%]"></div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-gray-800">
              <span className="text-gray-400 text-sm">Top Post Reach</span>
              <span className="text-white font-bold">1.2k</span>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-gray-800">
              <span className="text-gray-400 text-sm">Peak Activity</span>
              <span className="text-white font-bold">10 PM - 1 AM</span>
            </div>
          </div>
        </SoftPaywall>
      </div>

      {/* Identity Toggle */}
      <div className="card flex items-center justify-between p-4 mb-6">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-lg ${mode === 'verified' ? 'bg-blue-900/30 text-blue-400' : 'bg-gray-800 text-gray-400'}`}
          >
            <Shield size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">Verified Identity</h3>
            <p className="text-xs text-gray-500">Switch between Anon and Verified</p>
          </div>
        </div>
        <button
          onClick={toggleMode}
          className={`relative w-12 h-6 rounded-full transition-colors ${mode === 'verified' ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          <div
            className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${mode === 'verified' ? 'left-7' : 'left-1'}`}
          ></div>
        </button>
      </div>

      {/* Badges Section */}
      <div className="bg-[var(--glass-panel)] rounded-[24px] p-6 border border-[var(--glass-border)] shadow-[var(--shadow-neon)]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-black text-white flex items-center gap-2 text-lg font-[var(--font-header)]">
            <Medal size={20} className="text-[var(--alert-yellow)]" /> BADGES
          </h3>
          <Link
            to="/achievements"
            className="text-xs font-bold text-[var(--neon-cyan)] hover:underline tracking-wider"
          >
            VIEW ALL
          </Link>
        </div>

        {badges.length > 0 ? (
          <div className="grid grid-cols-4 gap-3">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="aspect-square bg-black/40 rounded-xl border border-[var(--glass-border)] flex flex-col items-center justify-center gap-1 group hover:border-[var(--neon-fuchsia)] transition-colors cursor-pointer relative overflow-hidden"
              >
                <div className="text-2xl drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:scale-110 transition-transform">
                  {badge.icon || '🏆'}
                </div>
                <span className="text-[8px] text-[var(--text-muted)] font-mono uppercase text-center px-1 truncate w-full">
                  {badge.name || 'Unlocked'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 border border-dashed border-[var(--glass-border)] rounded-xl">
            <p className="text-xs text-[var(--text-muted)] mb-2">No badges earned yet.</p>
            <p className="text-[10px] text-[var(--text-secondary)]">
              Complete quests to earn recognition.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
