import { createContext, useContext, useEffect, useState } from 'react';
import { signInAnonymously, onAuthStateChanged, updateProfile } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async firebaseUser => {
      if (firebaseUser) {
        setUser(firebaseUser);

        // Load or create user profile
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setProfile(userSnap.data());
        } else {
          // Create new profile for first-time user
          const newProfile = {
            uid: firebaseUser.uid,
            username: `Anon${Math.floor(Math.random() * 10000)}`,
            points: 0,
            level: 1,
            streak: 0,
            badges: [],
            createdAt: new Date().toISOString(),
            lastActive: new Date().toISOString(),
          };

          await setDoc(userRef, newProfile);
          setProfile(newProfile);
        }
        try {
          await signInAnonymously(auth);
        } catch (error) {
          console.error('Anonymous sign-in failed:', error);
          // Fallback for demo if Firebase Auth is not enabled or fails
          const mockUid = `mock-${Date.now()}`;
          const mockUser = {
            uid: mockUid,
            isAnonymous: true,
            displayName: 'Guest User',
          };
          setUser(mockUser);

          // Set mock profile
          setProfile({
            uid: mockUid,
            username: 'Guest',
            points: 0,
            level: 1,
            streak: 0,
            badges: [],
            createdAt: new Date().toISOString(),
            lastActive: new Date().toISOString(),
          });

          setLoading(false);
        }
      } else {
        setLoading(false);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const updateUsername = async newUsername => {
    if (!user) return;

    try {
      // Update Firebase Auth display name
      await updateProfile(user, { displayName: newUsername });

      // Update Firestore profile
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, { username: newUsername }, { merge: true });

      setProfile(prev => ({ ...prev, username: newUsername }));
      return true;
    } catch (error) {
      console.error('Failed to update username:', error);
      return false;
    }
  };

  const updateUserProfile = async updates => {
    if (!user) return;

    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, { ...updates, lastActive: new Date().toISOString() }, { merge: true });
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const value = {
    user,
    profile,
    loading,
    updateUsername,
    updateUserProfile,
    isAnonymous: user?.isAnonymous || true,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};
