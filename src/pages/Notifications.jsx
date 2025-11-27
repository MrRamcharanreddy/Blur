import React from 'react';
import { useNotification } from '../context/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { Bell, Trash2, Check } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const Notifications = () => {
  const { notifications, unreadCount, markAsRead, clearAll } = useNotification();
  const navigate = useNavigate();

  const handleNotificationClick = notif => {
    markAsRead(notif.id);

    // Navigate based on notification type
    if (notif.link) {
      navigate(notif.link);
    }
  };

  const newNotifications = notifications.filter(n => !n.read);
  const oldNotifications = notifications.filter(n => n.read);

  return (
    <div className="flex flex-col h-full pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter font-[var(--font-header)] flex items-center gap-2">
            <Bell className="text-[var(--alert-yellow)]" size={28} />
            ALERTS
          </h1>
          {unreadCount > 0 && (
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {unreadCount} new notification{unreadCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        {notifications.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--alert-red)] transition-colors"
          >
            <Trash2 size={14} />
            Clear
          </button>
        )}
      </div>

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-[var(--glass-panel)] border border-[var(--glass-border)] flex items-center justify-center mb-4">
            <Bell size={32} className="text-[var(--text-muted)]" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No Notifications</h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-xs">
            You're all caught up! Notifications will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* New Notifications */}
          {newNotifications.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--neon-cyan)] animate-pulse"></span>
                New
              </h2>
              <div className="space-y-2">
                {newNotifications.map(notif => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-[var(--glass-panel)] border border-[var(--neon-cyan)]/30 rounded-xl p-4 cursor-pointer hover:border-[var(--neon-cyan)] transition-colors group relative overflow-hidden"
                    onClick={() => handleNotificationClick(notif)}
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-[var(--neon-cyan)]"></div>

                    <div className="flex items-start gap-3 ml-2">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-white text-sm">{notif.title}</h3>
                          <span className="text-[9px] text-[var(--text-muted)] font-mono">
                            {notif.timestamp ? dayjs(notif.timestamp).fromNow() : 'Just now'}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">{notif.message}</p>
                      </div>
                      <Check
                        size={16}
                        className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Earlier Notifications */}
          {oldNotifications.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                Earlier
              </h2>
              <div className="space-y-2">
                {oldNotifications.map(notif => (
                  <div
                    key={notif.id}
                    className="bg-[var(--glass-panel)] border border-[var(--glass-border)] rounded-xl p-4 cursor-pointer hover:border-[var(--glass-border-hover)] transition-colors opacity-60 hover:opacity-100"
                    onClick={() => handleNotificationClick(notif)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-sm mb-1">{notif.title}</h3>
                        <p className="text-xs text-[var(--text-secondary)]">{notif.message}</p>
                      </div>
                      <span className="text-[9px] text-[var(--text-muted)] font-mono">
                        {notif.timestamp ? dayjs(notif.timestamp).fromNow() : 'Earlier'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
