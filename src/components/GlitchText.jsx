import React, { useState, useEffect } from 'react';

const GlitchText = ({ children, className = '', trigger = false }) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsGlitching(true);
      const timeout = setTimeout(() => setIsGlitching(false), 600);
      return () => clearTimeout(timeout);
    }
  }, [trigger]);

  return (
    <span className={`relative inline-block ${className}`}>
      <span className={isGlitching ? 'animate-glitch' : ''}>{children}</span>
      {isGlitching && (
        <>
          <span
            className="absolute top-0 left-0 animate-glitch-1"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
              textShadow: '-2px 0 var(--neon-cyan)',
            }}
          >
            {children}
          </span>
          <span
            className="absolute top-0 left-0 animate-glitch-2"
            style={{
              clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
              textShadow: '2px 0 var(--neon-fuchsia)',
            }}
          >
            {children}
          </span>
        </>
      )}
    </span>
  );
};

export default GlitchText;
