import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from './AuthContext';
import { playNotificationSound } from '../utils/soundPlayer';

const NotificationContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user } = useAuth();

  // Real-time listener for notifications
  useEffect(() => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    const notificationsRef = collection(db, 'users', user.uid, 'notifications');
    const q = query(notificationsRef, orderBy('timestamp', 'desc'));

    const unsubscribe = onSnapshot(q, snapshot => {
      const notifs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate(),
      }));

      setNotifications(notifs);

      // Calculate unread count
      const unread = notifs.filter(n => !n.read).length;
      setUnreadCount(unread);

      // Show toast for new unread notifications (only if they're recent)
      notifs.forEach(notif => {
        if (!notif.read && notif.timestamp) {
          const timeSinceCreation = Date.now() - notif.timestamp.getTime();
          if (timeSinceCreation < 5000) {
            // Only show toast for notifications created in last 5 seconds
            if (notif.priority === 'HIGH') {
              playNotificationSound();
              toast(notif.message, {
                icon: '🔥',
                duration: 4000,
                style: { border: '1px solid #ff006e', background: '#1a1a1a', color: '#fff' },
              });
            } else {
              toast(notif.message, {
                icon: '🔔',
                duration: 3000,
                style: { background: '#333', color: '#fff' },
              });
            }
          }
        }
      });
    });

    return unsubscribe;
  }, [user]);

  const markAsRead = useCallback(
    async id => {
      if (!user) return;

      try {
        const notifRef = doc(db, 'users', user.uid, 'notifications', id);
        await updateDoc(notifRef, { read: true });
      } catch (error) {
        console.error('Error marking notification as read:', error);
      }
    },
    [user]
  );

  const clearAll = useCallback(async () => {
    // Not implemented - would require batch delete
    setNotifications([]);
    setUnreadCount(0);
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
