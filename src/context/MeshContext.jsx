import React, { createContext, useContext, useState, useEffect } from 'react';

const MeshContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useMesh = () => useContext(MeshContext);

export const MeshProvider = ({ children }) => {
  const [peers, setPeers] = useState(0);
  const [signalStrength, setSignalStrength] = useState('medium'); // weak, medium, strong
  const [isConnected] = useState(true);

  // Simulate mesh dynamics
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly fluctuate peers and signal
      const newPeers = Math.floor(Math.random() * 15) + 5; // 5-20 peers
      setPeers(newPeers);

      const strengths = ['weak', 'medium', 'strong'];
      const randomStrength = strengths[Math.floor(Math.random() * strengths.length)];
      setSignalStrength(randomStrength);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const broadcastMessage = async message => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    // In a real app, this would propagate to peers
    console.log('Broadcasting to mesh:', message);
    return true;
  };

  return (
    <MeshContext.Provider value={{ peers, signalStrength, isConnected, broadcastMessage }}>
      {children}
    </MeshContext.Provider>
  );
};
