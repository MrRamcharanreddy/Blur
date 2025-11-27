import React, { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storageManager';
import { calculateTier, calculateLevel, TIERS } from '../utils/tierCalculator';
import { calculateReward } from '../utils/rewardEngine';
import { playLevelUpSound } from '../utils/soundPlayer';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const GamificationContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useGamification = () => useContext(GamificationContext);

export const GamificationProvider = ({ children }) => {
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [tier, setTier] = useState(TIERS.LURKER);
  const [nextTier, setNextTier] = useState(TIERS.LOCAL);
  const [progress, setProgress] = useState(0);
  const [badges, setBadges] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const loadData = async () => {
      const savedPoints = (await storage.user.get('points')) || 0;
      const savedBadges = (await storage.user.get('badges')) || [];
      setPoints(savedPoints);
      setBadges(savedBadges);

      // Initial tier and level calculation without sound
      const { current, next, progress } = calculateTier(savedPoints);
      const currentLevel = calculateLevel(savedPoints);
      setTier(current);
      setNextTier(next);
      setProgress(progress);
      setLevel(currentLevel);
    };
    loadData();
  }, []);

  const syncToFirestore = async (currentPoints, currentLevel, currentTier) => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(
        userRef,
        {
          points: currentPoints,
          level: currentLevel,
          tier: currentTier.name,
          lastActive: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (error) {
      console.error('Error syncing to Firestore:', error);
    }
  };

  const updateTier = currentPoints => {
    const { current, next, progress } = calculateTier(currentPoints);
    const currentLevel = calculateLevel(currentPoints);
    const previousLevel = level;

    // Check for level up
    if (currentLevel > previousLevel && currentPoints > 0) {
      playLevelUpSound();
      setShowCelebration(true);
      toast.success(`Level Up! You're now Level ${currentLevel}!`, { icon: '🎉' });
    }

    // Check for tier up
    if (current.name !== tier.name && currentPoints > 0) {
      toast.success(`Tier Up! You are now a ${current.name}!`, { icon: current.emoji });
    }

    setTier(current);
    setNextTier(next);
    setProgress(progress);
    setLevel(currentLevel);

    // Sync to Firestore
    syncToFirestore(currentPoints, currentLevel, current);
  };

  const addPoints = async (amount, reason) => {
    const newPoints = points + amount;
    setPoints(newPoints);
    await storage.user.set('points', newPoints);
    updateTier(newPoints);
    toast.success(`+${amount} Echo Points: ${reason}`, {
      style: { background: '#333', color: '#fff' },
    });
  };

  const performAction = actionType => {
    const reward = calculateReward(actionType);
    if (reward > 0) {
      addPoints(reward, actionType);
    }
  };

  return (
    <GamificationContext.Provider
      value={{
        points,
        level,
        tier,
        nextTier,
        progress,
        badges,
        performAction,
        addPoints,
        showCelebration,
        setShowCelebration,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
};
