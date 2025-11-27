import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const IdentityContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useIdentity = () => useContext(IdentityContext);

export const IdentityProvider = ({ children }) => {
  const { user, profile: authProfile } = useAuth();
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('echo_identity_mode') || 'anonymous';
  }); // 'anonymous' | 'verified'

  const toggleMode = () => {
    setMode(prev => {
      const newMode = prev === 'anonymous' ? 'verified' : 'anonymous';
      localStorage.setItem('echo_identity_mode', newMode);
      return newMode;
    });
  };

  // Use auth profile if available, otherwise fallback to a temporary structure (though AuthContext handles anon auth)
  const profile = authProfile || {
    uid: user?.uid,
    username: 'Loading...',
    verified: false,
    isPremium: false,
  };

  // Mock upgrade function
  const upgradeToPremium = () => {
    // In a real app, this would update Firestore
    // For now, we'll just update the local state via a hack or context refresh
    // Since profile comes from AuthContext -> Firestore, we can't easily "set" it here without writing to DB
    // So we'll just simulate it for the session
    profile.isPremium = true;
    // Force re-render if needed, but for this demo, mutating the object might be enough if components re-read it
    // Ideally, we'd write to Firestore: updateDoc(doc(db, 'users', user.uid), { isPremium: true })
  };

  return (
    <IdentityContext.Provider value={{ mode, toggleMode, profile, user, upgradeToPremium }}>
      {children}
    </IdentityContext.Provider>
  );
};
