import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRooms } from '../context/RoomContext';
import { useIdentity } from '../context/IdentityContext';
import { Send, ArrowLeft, Clock, User, Shield, Crown, Zap } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const RoomChat = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { rooms, getRoomMessages, sendMessage, leaveRoom } = useRooms();
  const { profile } = useIdentity();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState('');

  const room = rooms.find(r => r.id === roomId);
  const messages = getRoomMessages(roomId);

  useEffect(() => {
    if (!room) {
      // Check if it's just loading or actually missing
      // For now, simple redirect if not found in context
      // In real app, might fetch single room doc
    }
  }, [room, navigate]);

  // Timer Logic
  useEffect(() => {
    if (!room?.expiresAt) return;

    const updateTimer = () => {
      const now = new Date();
      const end = new Date(room.expiresAt);
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('EXPIRED');
        return;
      }

      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${minutes}m ${seconds}s`);
    };

    const interval = setInterval(updateTimer, 1000);
    updateTimer();
    return () => clearInterval(interval);
  }, [room?.expiresAt]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = e => {
    e.preventDefault();
    if (!input.trim()) return;

    // Determine identity based on room type
    // Private rooms (Company Requests) -> Real Identity
    // Secret Rooms -> Anonymous
    const isAnonymous = room?.type !== 'private';

    sendMessage(input, isAnonymous);
    setInput('');
  };

  const handleLeave = () => {
    leaveRoom();
    navigate(room?.type === 'private' ? '/requests' : '/secret-rooms');
  };

  if (!room)
    return (
      <div className="flex items-center justify-center h-screen text-[var(--text-muted)]">
        Loading Room...
      </div>
    );

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      {/* Header */}
      <header className="p-4 bg-[rgba(10,10,15,0.9)] backdrop-blur-md border-b border-[var(--glass-border)] flex items-center justify-between sticky top-0 z-20 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        <button
          onClick={handleLeave}
          className="text-[var(--text-muted)] hover:text-white transition-colors p-2 -ml-2"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="text-center">
          <h2 className="font-black text-white text-sm tracking-tight flex items-center justify-center gap-2">
            {room.type === 'premium' && <Crown size={14} className="text-[#FFD700]" />}
            {room.type === 'private' && <User size={14} className="text-[var(--primary)]" />}
            {room.name}
          </h2>
          <div
            className={`flex items-center justify-center gap-1.5 text-[10px] font-mono font-bold ${timeLeft === 'EXPIRED' ? 'text-[var(--alert-red)]' : 'text-[var(--neon-fuchsia)]'}`}
          >
            <Clock size={10} /> {timeLeft}
          </div>
        </div>

        <div className="w-8 h-8 rounded-full bg-[var(--glass-panel)] border border-[var(--glass-border)] flex items-center justify-center">
          <span className="text-[10px] font-bold text-[var(--neon-cyan)]">{room.userCount}</span>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 relative">
        {/* Background Effect */}
        <div className="fixed inset-0 pointer-events-none opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

        <div className="text-center my-6">
          <div className="inline-block px-4 py-2 rounded-full bg-[var(--glass-panel)] border border-[var(--glass-border)]">
            <p className="text-[10px] text-[var(--text-secondary)] flex items-center gap-2">
              <Shield size={12} className="text-[var(--success)]" />
              {room.type === 'private'
                ? 'End-to-End Encrypted. Identities Revealed.'
                : 'Messages are anonymous and self-destruct.'}
            </p>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {messages.map(msg => {
            const isMe = msg.userId === (profile?.id || profile?.uid);
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 relative group ${
                    isMe
                      ? 'bg-[var(--neon-fuchsia)]/10 border border-[var(--neon-fuchsia)]/30 text-white rounded-tr-none'
                      : 'bg-[var(--glass-panel)] border border-[var(--glass-border)] text-white rounded-tl-none'
                  }`}
                >
                  {!isMe && (
                    <div className="text-[10px] font-bold mb-1 flex items-center gap-1 opacity-70">
                      {msg.isAnonymous ? (
                        <>
                          <User size={10} /> Anon
                        </>
                      ) : (
                        <span className="text-[var(--neon-cyan)]">{msg.username}</span>
                      )}
                    </div>
                  )}

                  <p className="text-sm leading-relaxed">{msg.content}</p>

                  <span className="text-[9px] text-white/30 absolute bottom-1 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {new Date(msg.timestamp?.toDate()).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-black/80 backdrop-blur-xl border-t border-[var(--glass-border)] pb-8">
        <form onSubmit={handleSend} className="flex gap-3 relative">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={room.type === 'private' ? 'Type a message...' : 'Whisper anonymously...'}
            className="flex-1 bg-[var(--glass-panel)] border border-[var(--glass-border)] rounded-xl px-4 py-3 text-white focus:border-[var(--neon-fuchsia)] outline-none transition-colors placeholder:text-[var(--text-muted)] text-sm"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="bg-[var(--neon-fuchsia)] text-black rounded-xl px-4 flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100 shadow-[0_0_15px_rgba(255,0,255,0.3)]"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default RoomChat;
