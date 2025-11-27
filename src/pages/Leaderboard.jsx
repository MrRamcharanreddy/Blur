import React, { useEffect, useState } from 'react';
import LeaderboardRow from '../components/LeaderboardRow';
import Badge from '../components/Badge';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useIdentity } from '../context/IdentityContext';
import { useGamification } from '../context/GamificationContext';
import { Trophy, Users, MapPin, Zap } from 'lucide-react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { TIERS } from '../utils/tierCalculator';

const Leaderboard = () => {
  const { profile } = useIdentity();
  const { points, level, tier } = useGamification();
  const [activeTab, setActiveTab] = useState('global'); // 'global' | 'local'
  const [topUsers, setTopUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Real-time Leaderboard Data
  useEffect(() => {
    setLoading(true);
    const usersRef = collection(db, 'users');
    const q = query(usersRef, orderBy('points', 'desc'), limit(20));

    const unsubscribe = onSnapshot(
      q,
      snapshot => {
        const users = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTopUsers(users);
        setLoading(false);
      },
      error => {
        console.error('Error fetching leaderboard:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  // Create current user object
  const currentUser = {
    id: profile?.uid || 'CURRENT',
    username: profile?.username || 'You',
    points: points,
    level: level,
    tier: tier.name,
    avatar: '😎',
  };

  // Find user rank
  const userRank = topUsers.findIndex(u => u.id === currentUser.id) + 1 || '-';

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 pb-0">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] flex items-center gap-2 mb-2">
          <Trophy className="text-[var(--accent)] fill-[var(--accent)]" /> Leaderboard
        </h2>
        <p className="text-xs text-[var(--text-secondary)] mb-4 font-medium">
          Top players worldwide
        </p>

        {/* Tabs */}
        <div className="flex p-1 bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-lg mb-4">
          <button
            onClick={() => setActiveTab('global')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${
              activeTab === 'global'
                ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-black shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Users size={14} /> Global
          </button>
          <button
            onClick={() => setActiveTab('local')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${
              activeTab === 'local'
                ? 'bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-black shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <MapPin size={14} /> Near You
          </button>
        </div>
      </div>

      {/* Sticky User Rank */}
      <div className="sticky top-0 z-10 px-4 pb-3 bg-gradient-to-b from-black via-black to-transparent">
        <div className="bg-[var(--glass-bg)] border-2 border-[var(--primary)] rounded-2xl p-4 shadow-[0_0_20px_rgba(0,212,255,0.3)]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="text-2xl">{currentUser.avatar}</div>
              <div>
                <div className="font-bold text-white text-sm">{currentUser.username}</div>
                <div className="text-xs text-[var(--text-secondary)]">Your Rank: #{userRank}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[var(--accent)] font-black text-lg">
              <Zap size={18} className="fill-[var(--accent)]" />
              {currentUser.points}
            </div>
          </div>
          <Badge tier={tier} level={level} size="sm" />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 pb-20">
        {loading ? (
          <LoadingSkeleton type="leaderboard" count={10} />
        ) : (
          <div className="space-y-2">
            {topUsers.map((user, index) => {
              const userTier = TIERS[user.tier?.toUpperCase()] || TIERS.LURKER;
              return (
                <div
                  key={user.id}
                  className={`bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-xl p-4 transition-all hover:border-[var(--primary)] ${
                    user.id === profile?.uid ? 'border-[var(--secondary)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`text-2xl font-black ${
                          index === 0
                            ? 'text-[#FFD700]'
                            : index === 1
                              ? 'text-[#C0C0C0]'
                              : index === 2
                                ? 'text-[#CD7F32]'
                                : 'text-[var(--text-muted)]'
                        }`}
                      >
                        #{index + 1}
                      </div>
                      <div className="text-xl">{user.avatar || '😎'}</div>
                      <div className="font-bold text-white text-sm">
                        {user.username || 'Anonymous'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[var(--accent)] font-bold">
                      <Zap size={16} className="fill-[var(--accent)]" />
                      {user.points || 0}
                    </div>
                  </div>
                  <Badge tier={userTier} level={user.level || 1} size="sm" />
                </div>
              );
            })}

            {topUsers.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                No players found yet. Be the first!
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
