import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { useIdentity } from './IdentityContext';
import { useQuests } from './QuestContext';
import toast from 'react-hot-toast';

const RoomContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useRooms = () => useContext(RoomContext);

export const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [messages, setMessages] = useState([]);
  const { profile } = useIdentity();
  const { trackAction } = useQuests();

  // Listen for active rooms
  useEffect(() => {
    const roomsRef = collection(db, 'rooms');
    // Initial query for rooms that haven't expired yet
    // Note: This 'now' is fixed at mount time, so we need local filtering too
    const now = new Date();
    const q = query(roomsRef, where('expiresAt', '>', now), orderBy('expiresAt', 'asc'));

    const unsubscribe = onSnapshot(q, snapshot => {
      const activeRooms = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        expiresAt: doc.data().expiresAt?.toDate(),
      }));
      setRooms(activeRooms);
    });

    return unsubscribe;
  }, []);

  // Periodic cleanup of expired rooms from local state
  useEffect(() => {
    const interval = setInterval(() => {
      setRooms(prevRooms => {
        const now = new Date();
        return prevRooms.filter(room => room.expiresAt > now);
      });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  // Listen for messages in active room
  useEffect(() => {
    if (!activeRoomId) {
      return;
    }

    const messagesRef = collection(db, 'rooms', activeRoomId, 'messages');
    const q = query(messagesRef, orderBy('timestamp', 'asc'));

    const unsubscribe = onSnapshot(q, snapshot => {
      const roomMessages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(roomMessages);
    });

    return unsubscribe;
  }, [activeRoomId]);

  const createNewRoom = async (name, type = 'basic', options = {}) => {
    if (!profile) return;

    try {
      // Default 1 hour, or custom duration
      const duration = options.duration || 60 * 60 * 1000;
      const expiresAt = new Date(Date.now() + duration);

      const roomData = {
        name,
        type, // 'basic', 'premium', 'private'
        createdBy: profile.id || profile.uid,
        createdAt: serverTimestamp(),
        expiresAt,
        userCount: 1,
        capacity: options.capacity || 50,
        isTrending: false,
        ...options.metadata, // Store extra data like requestId
      };

      const docRef = await addDoc(collection(db, 'rooms'), roomData);
      toast.success(`Room "${name}" created!`);
      return docRef.id;
    } catch (error) {
      console.error('Error creating room:', error);
      toast.error('Failed to create room');
    }
  };

  const joinRoom = async roomId => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return false;

    // Optimistic check (real check should be transaction/rules)
    if (room.userCount >= room.capacity) {
      toast.error('Room is full!');
      return false;
    }

    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        userCount: increment(1),
      });

      setActiveRoomId(roomId);
      trackAction('JOIN_ROOM');
      return true;
    } catch (error) {
      console.error('Error joining room:', error);
      return false;
    }
  };

  const leaveRoom = async () => {
    if (activeRoomId) {
      try {
        const roomRef = doc(db, 'rooms', activeRoomId);
        await updateDoc(roomRef, {
          userCount: increment(-1),
        });
      } catch (error) {
        console.error('Error leaving room:', error);
      }
    }
    setActiveRoomId(null);
  };

  const sendMessage = async (content, isAnonymous) => {
    if (!activeRoomId || !profile) return;

    try {
      const messagesRef = collection(db, 'rooms', activeRoomId, 'messages');
      await addDoc(messagesRef, {
        content,
        userId: profile.id || profile.uid,
        username: isAnonymous ? 'Anonymous' : profile.username || 'User',
        isAnonymous,
        timestamp: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    }
  };

  const getRoomMessages = roomId => {
    if (roomId === activeRoomId) return messages;
    return [];
  };

  return (
    <RoomContext.Provider
      value={{
        rooms,
        activeRoomId,
        createNewRoom,
        joinRoom,
        leaveRoom,
        sendMessage,
        getRoomMessages,
      }}
    >
      {children}
    </RoomContext.Provider>
  );
};
