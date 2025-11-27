import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useGeolocation } from '../hooks/useGeolocation';
import { useGamification } from './GamificationContext';
import { useFloatingRewards } from '../components/ui/FloatingRewards';
import toast from 'react-hot-toast';

const ScannerContext = createContext();

export const useScanner = () => useContext(ScannerContext);

export const ScannerProvider = ({ children }) => {
  const { position } = useGeolocation();
  const { performAction } = useGamification();
  const { triggerReward } = useFloatingRewards();
  const [pois, setPois] = useState([]);
  const [lastScanTime, setLastScanTime] = useState(0);

  // Generate procedural POIs based on location
  const generatePois = useCallback((lat, lng) => {
    const newPois = [];
    const count = 5 + Math.floor(Math.random() * 5); // 5-10 items

    for (let i = 0; i < count; i++) {
      const type = Math.random() > 0.7 ? 'DROP' : 'SHARD';
      const angle = Math.random() * 360;
      const distance = 0.2 + Math.random() * 0.7; // 20% to 90% of radius

      newPois.push({
        id: Date.now() + i,
        type,
        angle,
        distance,
        collected: false,
        value: type === 'SHARD' ? 10 : 50,
      });
    }
    setPois(newPois);
    setLastScanTime(Date.now());
  }, []);

  // Auto-scan when moving significantly or on first load
  useEffect(() => {
    if (position && pois.length === 0) {
      generatePois(position.lat, position.lng);
    }
  }, [position, generatePois, pois.length]);

  // Fetch Active Requests as POIs
  useEffect(() => {
    const requestsRef = collection(db, 'requests');
    const q = query(requestsRef, where('status', '==', 'OPEN'));

    const unsubscribe = onSnapshot(q, snapshot => {
      const requestPois = snapshot.docs.map(doc => {
        const data = doc.data();
        // Mock angle/distance since we don't have real relative calc yet
        // In real app, calculate bearing and distance from user position
        return {
          id: doc.id,
          type: 'REQUEST',
          angle: Math.random() * 360,
          distance: 0.3 + Math.random() * 0.5,
          title: data.type,
          author: data.author,
          value: 0,
        };
      });

      setPois(prev => {
        // Keep non-request POIs
        const otherPois = prev.filter(p => p.type !== 'REQUEST');
        return [...otherPois, ...requestPois];
      });
    });

    return unsubscribe;
  }, []);

  const collectPoi = (poiId, x, y) => {
    setPois(prev => {
      const poi = prev.find(p => p.id === poiId);
      if (!poi || poi.collected) return prev;

      // Trigger rewards
      if (poi.type === 'SHARD') {
        performAction('COLLECT_SHARD');
        triggerReward('+10 SHARDS', x, y, 'var(--neon-lime)');
        if (navigator.vibrate) navigator.vibrate(50);
      } else if (poi.type === 'DROP') {
        performAction('CLAIM_DROP');
        triggerReward('+50 XP', x, y, 'var(--neon-fuchsia)');
        if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
      }

      return prev.filter(p => p.id !== poiId);
    });
  };

  const scanArea = () => {
    if (Date.now() - lastScanTime < 5000) {
      toast.error('Scanner recharging...');
      return;
    }

    if (position) {
      generatePois(position.lat, position.lng);
      toast.success('Scan complete. New signals detected.');
    }
  };

  return (
    <ScannerContext.Provider value={{ pois, collectPoi, scanArea }}>
      {children}
    </ScannerContext.Provider>
  );
};
