import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRooms } from '../context/RoomContext';
import { useIdentity } from '../context/IdentityContext';
import { Users, Clock, Plus, Lock, ArrowRight, Crown, Zap } from 'lucide-react';
import PremiumModal from '../components/premium/PremiumModal';
import toast from 'react-hot-toast';

const SecretRooms = () => {
  const { rooms, createNewRoom, joinRoom } = useRooms();
  const { profile } = useIdentity();
  const navigate = useNavigate();
  const [isCreating, setIsCreating] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(null); // 'create' or roomId

  const handleJoin = async roomId => {
    if (actionLoading) return;
    setActionLoading(roomId);
    try {
      const ok = await joinRoom(roomId);
      if (ok) {
        navigate(`/room/${roomId}`);
      } else {
        toast.error('Failed to join room');
      }
    } catch (err) {
      toast.error('Failed to join room');
    } finally {
      setActionLoading(null);
    }
  };

  const handleCreateRoom = async e => {
    e.preventDefault();
    const form = new FormData(e.target);
    const roomName = (form.get('roomName') || '').toString().trim();
    const isPremiumRoom = form.get('isPremium') !== null;

    if (isPremiumRoom && !profile?.isPremium) {
      setShowPremiumModal(true);
      return;
    }

    if (!roomName) return;

    setActionLoading('create');
    try {
      const newRoom = await createNewRoom(roomName, isPremiumRoom ? 'premium' : 'basic');
      toast.success('Room created successfully!');
      setIsCreating(false);
      if (newRoom?.id) {
        navigate(`/room/${newRoom.id}`);
      }
    } catch (err) {
      toast.error('Unable to create room');
    } finally {
      setActionLoading(null);
    }
  };

  const formatTimeLeft = expiresAt => {
    const diffMs = new Date(expiresAt) - Date.now();
    if (isNaN(diffMs) || diffMs <= 0) return '0m';
    const minutes = Math.floor(diffMs / 60000);
    if (minutes >= 60) {
      const hrs = Math.floor(minutes / 60);
      const rem = minutes % 60;
      return rem === 0 ? `${hrs}h` : `${hrs}h ${rem}m`;
    }
    return `${minutes}m`;
  };

  const list = Array.isArray(rooms) ? rooms : [];

  return (
    <div className="min-h-screen p-4 pb-24 pt-6">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-white flex items-center gap-3 mb-2 tracking-tight">
          <div className="bg-[var(--secondary)] p-2 rounded-lg">
            <Lock size={24} className="text-black" />
          </div>
          Secret Rooms
        </h1>
        <p className="text-[var(--text-secondary)] text-sm font-medium pl-1">
          Ephemeral chats that vanish in{' '}
          <span className="text-[var(--secondary)] font-bold">60 minutes</span> ⏰
        </p>
      </header>

      {/* Create Room Button */}
      {!isCreating ? (
        <button
          onClick={() => setIsCreating(true)}
          className="w-full py-4 bg-gradient-to-r from-[var(--secondary)] to-[#D9005B] text-white rounded-2xl font-bold flex items-center justify-center gap-2 mb-8 hover:scale-[1.02] transition-transform shadow-[0_6px_25px_rgba(255,0,110,0.3)] border border-white/10"
        >
          <Plus size={22} strokeWidth={3} /> Create Secret Room
        </button>
      ) : (
        <div className="mb-8 bg-[var(--glass-bg)] backdrop-blur-xl p-6 rounded-[24px] border border-[var(--glass-border)] animate-scale-in shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--secondary)]/10 blur-[40px] rounded-full pointer-events-none"></div>

          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Zap size={18} className="text-[var(--secondary)]" /> New Room
          </h3>

          <form onSubmit={handleCreateRoom} className="space-y-5 relative z-10">
            <div>
              <label className="block text-xs font-bold text-[var(--text-secondary)] mb-2 uppercase tracking-wider">
                Room Name
              </label>
              <input
                name="roomName"
                autoFocus
                required
                placeholder="e.g., Midnight Confessions"
                className="w-full bg-black/40 border border-[var(--glass-border)] rounded-xl p-4 text-white focus:border-[var(--secondary)] outline-none transition-colors placeholder:text-[var(--text-muted)]"
              />
            </div>

            <label className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-900 to-black border border-gray-800 cursor-pointer hover:border-gray-600 transition-colors group">
              <div className="relative">
                <input type="checkbox" name="isPremium" className="peer sr-only" />
                <div className="w-6 h-6 border-2 border-gray-600 rounded flex items-center justify-center peer-checked:bg-[var(--accent-neon)] peer-checked:border-[var(--accent-neon)] transition-all">
                  <Crown size={14} className="text-black opacity-0 peer-checked:opacity-100" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-bold text-white group-hover:text-[var(--accent-neon)] transition-colors">
                    Premium Room
                  </span>
                  <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-black text-[10px] font-black px-1.5 rounded">
                    PRO
                  </span>
                </div>
                <p className="text-xs text-gray-400">
                  Lasts 24h • Up to 50 users • Priority listing
                </p>
              </div>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                className="flex-1 py-3.5 bg-gray-800/50 text-gray-300 rounded-xl font-bold hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading === 'create'}
                className="flex-1 py-3.5 bg-gradient-to-r from-[var(--secondary)] to-[#D9005B] text-white rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-lg disabled:opacity-50"
              >
                {actionLoading === 'create' ? 'Creating...' : 'Create Room'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Room List */}
      <div className="space-y-4">
        {list.length === 0 ? (
          <div className="text-center py-16 px-6">
            <div className="bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-[24px] p-8 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[rgba(255,255,255,0.03)] flex items-center justify-center mb-6 animate-pulse-slow">
                <Users size={32} className="text-[var(--text-muted)]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">It's quiet... too quiet.</h3>
              <p className="text-[var(--text-muted)] text-sm max-w-[250px]">
                No active secret rooms right now. Be the spark that starts the fire! 🔥
              </p>
            </div>
          </div>
        ) : (
          list.map(room => (
            <button
              key={room.id}
              type="button"
              onClick={() => handleJoin(room.id)}
              disabled={!!actionLoading}
              aria-label={`Join ${room.name}`}
              className="bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-[24px] p-6 hover:border-[var(--secondary)] hover:shadow-[0_0_25px_rgba(255,0,110,0.2)] transition-all cursor-pointer group relative overflow-hidden text-left"
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--secondary)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              {room.isTrending && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-black text-[10px] font-black px-3 py-1 rounded-bl-xl shadow-lg z-10">
                  🔥 TRENDING
                </div>
              )}

              <div className="flex justify-between items-start mb-3 relative z-10">
                <h3 className="font-bold text-white text-xl group-hover:text-[var(--secondary)] transition-colors pr-8">
                  {room.name}
                </h3>
                {room.type === 'premium' && (
                  <div className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] p-1.5 rounded-lg shadow-lg">
                    <Crown size={14} className="text-black fill-black" />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-5 text-xs text-[var(--text-secondary)] relative z-10">
                <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 rounded-full border border-white/5">
                  <Users size={14} className="text-[var(--primary)]" />
                  <span className="font-semibold text-gray-300">
                    {room.userCount}/{room.capacity || 10}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 rounded-full border border-white/5">
                  <Clock size={14} className="text-[var(--secondary)]" />
                  <span className="font-semibold text-gray-300">
                    {formatTimeLeft(room.expiresAt)} left
                  </span>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 bg-white/10 p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight className="text-white" size={20} />
              </div>
            </button>
          ))
        )}
      </div>

      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        triggerFeature="Premium Rooms"
      />
    </div>
  );
};

export default SecretRooms;