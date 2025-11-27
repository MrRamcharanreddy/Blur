import React from 'react';
import { useIdentity } from '../context/IdentityContext';
import { User, Ghost } from 'lucide-react';

const IdentityToggle = () => {
  const { mode, toggleMode } = useIdentity();
  const isAnon = mode === 'anonymous';

  return (
    <button
      onClick={toggleMode}
      className={`
                relative flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 backdrop-blur-md
                ${
                  isAnon
                    ? 'bg-[rgba(255,0,110,0.1)] border-[var(--secondary)] text-[var(--secondary)] shadow-[0_0_10px_rgba(255,0,110,0.2)]'
                    : 'bg-[rgba(0,212,255,0.1)] border-[var(--primary)] text-[var(--primary)] shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                }
            `}
    >
      <div className={`transition-transform duration-500 ${isAnon ? 'rotate-180' : 'rotate-0'}`}>
        {isAnon ? <Ghost size={14} /> : <User size={14} />}
      </div>

      <span className="text-[12px] font-bold tracking-wide">
        {isAnon ? 'Anonymous' : 'Real ID'}
      </span>
    </button>
  );
};

export default IdentityToggle;
