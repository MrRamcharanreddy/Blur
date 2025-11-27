import React from 'react';
import { MapPin, Flame, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
import HeatAvatar from './HeatAvatar';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const PostCard = ({ post, onHype, onComment }) => {
  const isRequest = post.type === 'request';
  const isGhost = post.isGhost || post.type === 'ghost';

  // Theme colors based on identity
  const theme = {
    accent: isGhost ? 'text-[var(--neon-fuchsia)]' : 'text-[var(--neon-cyan)]',
    border: isGhost ? 'border-[var(--neon-fuchsia)]' : 'border-[var(--neon-cyan)]',
  };

  // Mock heat if not present (for now)
  const heat = post.heat || (post.hypes ? Math.min(post.hypes, 100) : 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative p-5 mb-4 rounded-2xl bg-[var(--glass-panel)] backdrop-blur-md border border-[var(--glass-border)] overflow-hidden group hover:border-[var(--glass-border-hover)] transition-colors`}
    >
      {/* Background Gradient for Requests */}
      {isRequest && (
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-transparent pointer-events-none" />
      )}

      <div className="flex justify-between items-start mb-3 relative z-10">
        <div className="flex items-center gap-3">
          <HeatAvatar url={post.userAvatar} heat={heat} type={isGhost ? 'ghost' : 'real'} />
          <div>
            <div className="flex items-center gap-2">
              <span className={`font-bold text-sm tracking-wide ${theme.accent}`}>
                @{isGhost ? 'Anonymous' : post.username || 'User'}
              </span>
              {heat > 80 && <span className="text-[9px] bg-red-500/20 text-red-400 px-1 rounded">HOT</span>}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] font-mono flex items-center gap-2">
              <MapPin size={10} /> {post.distance || '0.5km'} • {post.timestamp ? dayjs(post.timestamp).fromNow() : 'Just now'}
            </div>
          </div>
        </div>

        {/* Hype Badge */}
        <div className="flex flex-col items-end">
          <button
            onClick={() => onHype && onHype(post.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 active:scale-95 transition-all border border-white/5 group-hover:border-white/20`}
          >
            <Flame size={14} className={post.hypes > 100 ? 'text-orange-500 fill-orange-500' : 'text-gray-400'} />
            <span className="text-xs font-bold text-gray-300">{post.hypes || 0}</span>
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-200 leading-relaxed relative z-10 font-light">
        {post.content}
      </p>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex gap-2 mt-4 relative z-10">
          {post.tags.map(tag => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-gray-400 border border-white/5 uppercase tracking-wider">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 relative z-10">
        <button onClick={() => onComment && onComment(post.id)} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
          <MessageCircle size={14} />
          <span>{post.comments || 0} Comments</span>
        </button>
        <div className="flex gap-3">
          <button className="text-gray-400 hover:text-white transition-colors"><Share2 size={14} /></button>
          <button className="text-gray-400 hover:text-white transition-colors"><MoreHorizontal size={14} /></button>
        </div>
      </div>
    </motion.div>
  );
};

export default PostCard;
