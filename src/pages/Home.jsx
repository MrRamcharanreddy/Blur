import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import CountdownTimer from '../components/CountdownTimer';
import ProgressBar from '../components/ProgressBar';
import IdentityToggle from '../components/IdentityToggle';
import RadiusControl from '../components/RadiusControl';

import { useQuests } from '../context/QuestContext';
import { useAuth } from '../context/AuthContext';
import { useRadius } from '../context/RadiusContext';
import { usePosts } from '../context/FirebasePostContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { Plus, MapPin, Wifi, AlertCircle, Flame, Compass, Users } from 'lucide-react';
import LiveSignal from '../components/LiveSignal';
import ProgressBarSleek from '../components/ProgressBarSleek';

const Home = () => {
  const { getDailyQuests, claimReward, getCompletionStats } = useQuests();
  const { user, profile } = useAuth();
  const { radius } = useRadius();
  const { position, loading: geoLoading, error: geoError } = useGeolocation();
  const [activeTab, setActiveTab] = useState('foryou'); // 'foryou' | 'nearby' | 'trending'

  const dailyQuests = getDailyQuests();
  const stats = getCompletionStats();

  // Mock posts with more data for testing
  const { posts, loading: postsLoading } = usePosts();

  // Filter and sort posts based on active tab
  const getFilteredPosts = () => {
    let filtered = [...posts];

    if (activeTab === 'nearby') {
      // Filter by radius (posts from context already have distanceKm calculated)
      // radius is in meters, distanceKm is in km
      const radiusKm = radius / 1000;
      filtered = filtered.filter(post => post.distanceKm !== null && post.distanceKm <= radiusKm);

      // Sort by distance
      filtered.sort((a, b) => (a.distanceKm || 999) - (b.distanceKm || 999));
    } else if (activeTab === 'trending') {
      // Sort by hype
      filtered = filtered.sort((a, b) => b.hype - a.hype);
    } else {
      // 'foryou' - Mix of recency and hype (simulated)
      filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    return filtered;
  };

  const displayPosts = getFilteredPosts();

  return (
    <div className="flex flex-col gap-4">
      {/* Firebase & Location Status */}
      <div className="flex flex-col gap-2">
        {user && (
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-900/20 border border-green-500/30 text-green-400">
              <Wifi size={12} />
              <span>Connected as {profile?.username || 'Anonymous'}</span>
            </div>
          </div>
        )}

        {position && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-900/20 border border-blue-500/30 text-blue-400 text-xs w-fit">
            <MapPin size={12} />
            <span>
              Location: {position.accuracy < 100 ? 'Accurate' : 'Approximate'} (
              {Math.round(position.accuracy)}m)
            </span>
          </div>
        )}

        {geoLoading && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-900/20 border border-yellow-500/30 text-yellow-400 text-xs w-fit">
            <AlertCircle size={12} />
            <span>Requesting location access...</span>
          </div>
        )}

        {geoError && (
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-900/20 border border-red-500/30 text-red-400 text-xs w-fit">
            <AlertCircle size={12} />
            <span>Location access denied - Posts will have limited range</span>
          </div>
        )}
      </div>

      {/* Feed Tabs */}
      <div className="flex relative mb-6 border-b border-[var(--glass-border)]">
        {['foryou', 'nearby', 'trending'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
                            flex-1 pb-3 text-[15px] font-bold capitalize transition-colors relative
                            ${activeTab === tab ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}
                        `}
          >
            {tab === 'foryou' ? 'For You' : tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-t-full shadow-[0_0_10px_rgba(0,240,255,0.5)]" />
            )}
          </button>
        ))}
      </div>

      {/* Live Signal Alert - Replaces "Recommended" */}
      {activeTab === 'foryou' && (
        <div className="mb-6">
          <LiveSignal />
        </div>
      )}

      {/* Enhanced Midnight Timer */}
      <div className="mb-6">
        <CountdownTimer />
      </div>

      {/* Daily Quests Widget - Enhanced */}
      <div className="bg-[var(--glass-panel)] border border-[var(--glass-border)] rounded-2xl animate-scale-in mb-6 overflow-hidden shadow-[var(--shadow-neon)]">
        <div className="p-4 border-b border-[var(--glass-border)] bg-[rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white font-[var(--font-header)] uppercase tracking-wider">
              DAILY GRIND
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {stats.completed}/{stats.total}
              </span>
              <div className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-fuchsia)] text-black text-[10px] font-black">
                +{stats.completed * 50} XP
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {dailyQuests.slice(0, 3).map(quest => (
            <div
              key={quest.id}
              className="flex flex-col gap-2 p-3 rounded-xl bg-[rgba(0,0,0,0.3)] border border-[var(--glass-border)] hover:border-[var(--neon-cyan-dim)] transition-all hover-lift group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                    {quest.icon}
                  </span>
                  <span className="text-xs font-bold text-white group-hover:text-[var(--neon-cyan)] transition-colors">
                    {quest.title}
                  </span>
                </div>
                {quest.isCompleted() && !quest.claimedAt ? (
                  <button
                    onClick={() => claimReward(quest.id)}
                    className="px-3 py-1 rounded-full bg-[var(--neon-cyan)] text-black text-[10px] font-black uppercase tracking-wider animate-pulse hover:scale-105 transition-transform shadow-[0_0_10px_var(--neon-cyan-glow)]"
                  >
                    Claim Reward
                  </button>
                ) : quest.claimedAt ? (
                  <span className="text-[var(--neon-lime)] text-[10px] font-black uppercase tracking-wider">
                    Completed
                  </span>
                ) : (
                  <span className="text-[var(--neon-fuchsia)] text-[10px] font-bold">
                    +{quest.reward.points} XP
                  </span>
                )}
              </div>

              <ProgressBarSleek
                progress={quest.progress}
                max={quest.target}
                className="w-full"
              />
            </div>
          ))}
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-[10px] text-gray-400 mb-2">
            <span className="font-semibold">Daily Progress</span>
            <span className="font-bold">
              {stats.completed}/{stats.total}
            </span>
          </div>
          <ProgressBar progress={stats.percentage} />
        </div>
      </div>

      {/* Feed */}
      <div className="flex flex-col pb-20">
        {postsLoading ? (
          <LoadingSkeleton type="post" count={5} />
        ) : displayPosts.length === 0 ? (
          <div className="text-center py-10 px-6">
            <div className="bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl p-8 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center mb-4">
                <Compass size={32} className="text-[var(--text-muted)]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No posts nearby</h3>
              <p className="text-[var(--text-muted)] text-sm mb-6 max-w-[250px]">
                There are no active posts within{' '}
                {radius >= 1000 ? `${radius / 1000}km` : `${radius}m`} of your location.
              </p>
              <button
                onClick={() => document.querySelector('button[class*="RadiusControl"]')?.click()}
                className="px-6 py-2 rounded-full bg-[var(--primary)] text-black font-bold text-sm hover:scale-105 transition-transform"
              >
                Expand Radius
              </button>
            </div>
          </div>
        ) : (
          displayPosts.map(post => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default Home;
