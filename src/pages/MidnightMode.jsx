import React, { useState, useEffect } from 'react';
import {
  Moon,
  Lock,
  Unlock,
  ShoppingBag,
  Eye,
  MessageSquare,
  AlertTriangle,
  ToggleLeft,
  ToggleRight,
  ArrowRight,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import PostCard from '../components/PostCard';
import BlackMarketModal from '../components/BlackMarketModal';
import { Link } from 'react-router-dom';

const MidnightMode = () => {
  const { isMidnight, toggleMidnightOverride, manualOverride } = useTheme();
  const [timeLeft, setTimeLeft] = useState('');
  const [showMarket, setShowMarket] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date();

      // If it's before 10 PM, target is 10 PM today
      if (now.getHours() < 22) {
        target.setHours(22, 0, 0, 0);
      } else {
        // If it's after 10 PM, target is 1 AM tomorrow
        if (now.getHours() >= 22) {
          target.setDate(now.getDate() + 1);
          target.setHours(1, 0, 0, 0);
        }
      }

      const diff = target - now;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();
    return () => clearInterval(timer);
  }, []);

  // Mock Midnight Posts
  const midnightPosts = [
    {
      id: 'm1',
      author: 'Ghost_77',
      content: 'I saw what happened at the old factory. They are hiding something big. #conspiracy',
      timestamp: Date.now() - 1000 * 60 * 5,
      hype: 666,
      isAnonymous: true,
      type: 'CONFESSION',
    },
    {
      id: 'm2',
      author: 'Neon_Drifter',
      content: "Anyone else hearing that humming sound near the subway? It's getting louder.",
      timestamp: Date.now() - 1000 * 60 * 15,
      hype: 128,
      isAnonymous: true,
      type: 'RUMOR',
    },
  ];

  if (!isMidnight) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center space-y-8 animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-[var(--neon-fuchsia)] blur-[50px] opacity-20 animate-pulse"></div>
          <Moon size={64} className="text-[var(--text-muted)] relative z-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-black text-white tracking-tighter">MIDNIGHT MODE</h2>
          <p className="text-[var(--text-muted)] font-medium">LOCKED UNTIL 10:00 PM</p>
        </div>

        <div className="font-mono text-4xl font-bold text-[var(--neon-fuchsia)] tabular-nums tracking-widest">
          {timeLeft}
        </div>

        <div className="p-4 rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] max-w-xs">
          <div className="flex items-center gap-2 text-[var(--alert-yellow)] mb-2 justify-center">
            <Lock size={16} />
            <span className="text-xs font-bold uppercase">Restricted Access</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Anonymous posting, secret rooms, and the black market are currently offline.
          </p>
        </div>

        {/* Dev Override */}
        <button
          onClick={toggleMidnightOverride}
          className="mt-8 text-xs text-[var(--text-muted)] hover:text-white flex items-center gap-2 border border-[var(--glass-border)] px-4 py-2 rounded-full transition-all hover:bg-[var(--glass-panel)]"
        >
          {manualOverride ? <ToggleRight className="text-[var(--neon-lime)]" /> : <ToggleLeft />}
          Dev Override: {manualOverride ? 'ON' : 'OFF'}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-24 animate-slide-up">
      {/* Header Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a0b1a] to-black border border-[var(--neon-fuchsia)] p-6">
        <div className="absolute top-0 right-0 p-4 opacity-20">
          <Moon size={120} className="text-[var(--neon-fuchsia)]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-[var(--neon-fuchsia)] text-black text-[10px] font-black uppercase">
              LIVE NOW
            </span>
            <span className="text-[var(--neon-fuchsia)] text-xs font-bold animate-pulse">
              ● 2X XP ACTIVE
            </span>
          </div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter mb-1">MIDNIGHT</h1>
          <p className="text-sm text-[var(--text-secondary)] max-w-[200px]">
            The city is listening. Secrets are currency. Anonymity is power.
          </p>
        </div>
      </div>

      {/* Black Market Button */}
      <button
        onClick={() => setShowMarket(true)}
        className="w-full py-4 bg-[rgba(255,0,255,0.05)] border border-[var(--neon-fuchsia)] rounded-xl flex items-center justify-center gap-3 group hover:bg-[var(--neon-fuchsia)] hover:text-black transition-all duration-300"
      >
        <ShoppingBag className="text-[var(--neon-fuchsia)] group-hover:text-black transition-colors" />
        <span className="font-bold text-[var(--neon-fuchsia)] group-hover:text-black tracking-wider">
          ACCESS BLACK MARKET
        </span>
      </button>

      {/* Secret Rooms Entry */}
      <div className="grid grid-cols-2 gap-4">
        <Link
          to="/secret-rooms"
          className="p-4 rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--neon-cyan)] transition-colors cursor-pointer group"
        >
          <div className="mb-3 p-2 bg-black/40 w-fit rounded-lg group-hover:text-[var(--neon-cyan)] transition-colors">
            <Eye size={20} />
          </div>
          <h3 className="font-bold text-white text-sm">Secret Rooms</h3>
          <p className="text-[10px] text-[var(--text-muted)]">3 Active Nearby</p>
        </Link>
        <div className="p-4 rounded-xl bg-[var(--glass-panel)] border border-[var(--glass-border)] hover:border-[var(--alert-red)] transition-colors cursor-pointer group">
          <div className="mb-3 p-2 bg-black/40 w-fit rounded-lg group-hover:text-[var(--alert-red)] transition-colors">
            <AlertTriangle size={20} />
          </div>
          <h3 className="font-bold text-white text-sm">Bounties</h3>
          <p className="text-[10px] text-[var(--text-muted)]">5 High Value Targets</p>
        </div>
      </div>

      {/* Live Confessions */}
      <div>
        <h3 className="font-black text-white text-lg mb-4 flex items-center gap-2">
          <MessageSquare size={18} className="text-[var(--neon-fuchsia)]" />
          LIVE CONFESSIONS
        </h3>
        <div className="space-y-4">
          {midnightPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      <BlackMarketModal isOpen={showMarket} onClose={() => setShowMarket(false)} />
    </div>
  );
};

export default MidnightMode;
