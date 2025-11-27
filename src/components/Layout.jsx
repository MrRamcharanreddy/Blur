import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Zap, Radar, Plus, Bell, User, MapPin } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import { useGeolocation } from '../hooks/useGeolocation';
import IdentitySwitcher from './IdentitySwitcher';
import RadiusControl from './RadiusControl';
import StatusBar from './StatusBar';
import GlitchText from './GlitchText';
import GlitchOverlay from './GlitchOverlay';
import RewardPopup from './RewardPopup';

const Layout = () => {
  const location = useLocation();
  const { unreadCount } = useNotification();
  const { position, accuracy, error } = useGeolocation();
  const isMidnight = location.pathname === '/midnight';
  const isActive = path => location.pathname === path;

  // Location status
  const locationStatus = error ? 'denied' : accuracy && accuracy < 50 ? 'accurate' : 'searching';

  React.useEffect(() => {
    if (isMidnight) {
      document.body.classList.add('midnight-mode');
    } else {
      document.body.classList.remove('midnight-mode');
    }
  }, [isMidnight]);

  return (
    <div
      className={`min-h-screen flex flex-col max-w-[600px] mx-auto border-x border-[var(--glass-border)] relative transition-colors duration-500 overflow-hidden ${isMidnight ? 'bg-[var(--bg-midnight)]' : 'bg-[var(--bg-core)]'}`}
    >
      {/* Ambient Orb Background */}
      <div className={`absolute -top-[20%] -right-[20%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 transition-colors duration-700 pointer-events-none ${isMidnight ? 'bg-[var(--neon-fuchsia)]' : 'bg-[var(--neon-cyan)]'}`} />

      {/* Glitch Overlay & Rewards */}
      <GlitchOverlay active={false} /> {/* Trigger logic to be added */}
      <RewardPopup reward={null} onClose={() => { }} /> {/* Trigger logic to be added */}

      {/* Header - Tactical HUD */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[var(--glass-panel)] border-b border-[var(--glass-border)] shadow-[var(--shadow-neon)]">
        <div className="px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* BLUR-SYC Logo with Glitch Effect */}
            <GlitchText
              className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-fuchsia)] font-[var(--font-header)]"
              trigger={false}
            >
              BLUR-SYC
            </GlitchText>
            {/* Location Status Icon */}
            <MapPin
              size={14}
              className={`${locationStatus === 'accurate'
                ? 'text-[var(--neon-lime)] animate-pulse'
                : locationStatus === 'denied'
                  ? 'text-[var(--alert-red)]'
                  : 'text-[var(--text-muted)] animate-pulse'
                }`}
            />
          </div>
          <div className="flex items-center gap-3">
            <RadiusControl />
            <IdentitySwitcher />
          </div>
        </div>
        {/* Status Bar - XP/Shards/Rep */}
        <StatusBar />
      </header>

      {/* Main Content - px-4 global padding */}
      <main className="flex-1 px-4 pb-24 pt-6 overflow-y-auto no-scrollbar space-y-6">
        <Outlet />
      </main>

      {/* Bottom Navigation - The HUD - Fixed */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-[600px] mx-auto backdrop-blur-xl bg-[rgba(0,0,0,0.9)] border-t border-[var(--glass-border)] h-[70px] flex justify-around items-center z-50 shadow-[0_-4px_30px_rgba(0,0,0,0.8)]">
        {/* FEED */}
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 transition-all ${isActive('/') ? 'scale-110' : 'opacity-50 hover:opacity-80'}`}
        >
          <Zap
            size={24}
            className={
              isActive('/')
                ? 'text-[var(--neon-cyan)] fill-[var(--neon-cyan-dim)] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]'
                : 'text-white'
            }
          />
          <span
            className={`text-[10px] font-bold font-[var(--font-header)] uppercase tracking-wider ${isActive('/') ? 'text-[var(--neon-cyan)]' : 'text-white'}`}
          >
            FEED
          </span>
        </Link>

        {/* SCAN */}
        <Link
          to="/map"
          className={`flex flex-col items-center gap-1 transition-all ${isActive('/map') ? 'scale-110' : 'opacity-50 hover:opacity-80'}`}
        >
          <Radar
            size={24}
            className={
              isActive('/map')
                ? 'text-[var(--neon-lime)] fill-[var(--neon-lime-glow)] drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]'
                : 'text-white'
            }
          />
          <span
            className={`text-[10px] font-bold font-[var(--font-header)] uppercase tracking-wider ${isActive('/map') ? 'text-[var(--neon-lime)]' : 'text-white'}`}
          >
            SCAN
          </span>
        </Link>

        {/* FAB - CREATE */}
        <div className="relative -top-6">
          <button className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-fuchsia)] flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.4)] animate-fab-pulse hover:scale-110 transition-transform border-4 border-black">
            <Plus size={32} className="text-black stroke-[3]" />
          </button>
        </div>

        {/* ALERT */}
        <Link
          to="/notifications"
          className={`flex flex-col items-center gap-1 transition-all relative ${isActive('/notifications') ? 'scale-110' : 'opacity-50 hover:opacity-80'}`}
        >
          <div className="relative">
            <Bell
              size={24}
              className={
                isActive('/notifications')
                  ? 'text-[var(--alert-yellow)] fill-[var(--alert-yellow)] drop-shadow-[0_0_10px_rgba(255,204,0,0.5)]'
                  : 'text-white'
              }
            />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[var(--alert-red)] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </div>
          <span
            className={`text-[10px] font-bold font-[var(--font-header)] ${isActive('/notifications') ? 'text-[var(--alert-yellow)]' : 'text-white'}`}
          >
            ALERT
          </span>
        </Link>

        <Link
          to="/profile"
          className={`flex flex-col items-center gap-1 transition-all ${isActive('/profile') ? 'scale-110' : 'opacity-50 hover:opacity-80'}`}
        >
          <User
            size={24}
            className={
              isActive('/profile')
                ? 'text-[var(--neon-fuchsia)] fill-[var(--neon-fuchsia-dim)] drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]'
                : 'text-white'
            }
          />
          <span
            className={`text-[10px] font-bold font-[var(--font-header)] ${isActive('/profile') ? 'text-[var(--neon-fuchsia)]' : 'text-white'}`}
          >
            USER
          </span>
        </Link>
      </nav>
    </div>
  );
};

export default Layout;
