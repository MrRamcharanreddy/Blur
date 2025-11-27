import React from 'react';
import { useMesh } from '../context/MeshContext';
import { Wifi, WifiOff } from 'lucide-react';

const MeshStrength = () => {
  const { signalStrength, isConnected, peers } = useMesh();

  const getColor = () => {
    if (!isConnected) return 'text-gray-500';
    switch (signalStrength) {
      case 'strong':
        return 'text-[var(--mesh-strong)]';
      case 'medium':
        return 'text-[var(--mesh-medium)]';
      case 'weak':
        return 'text-[var(--mesh-weak)]';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="flex items-center gap-2" title={`${peers} peers connected`}>
      {isConnected ? (
        <Wifi size={20} className={getColor()} />
      ) : (
        <WifiOff size={20} className="text-gray-500" />
      )}
      <span className="text-xs text-muted hidden sm:block">{peers} peers</span>
    </div>
  );
};

export default MeshStrength;
