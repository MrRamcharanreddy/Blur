import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

// Simple hook to get window size if we don't want to add react-use
const useWindowSizeCustom = () => {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return size;
};

const CelebrationAnimation = ({ active, duration = 5000, onComplete }) => {
  const { width, height } = useWindowSizeCustom();

  useEffect(() => {
    if (active && duration) {
      const timer = setTimeout(() => {
        if (onComplete) onComplete();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [active, duration, onComplete]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={500}
        gravity={0.2}
        colors={['#00f3ff', '#bc13fe', '#ff006e', '#ffd60a']}
      />
    </div>
  );
};

export default CelebrationAnimation;
