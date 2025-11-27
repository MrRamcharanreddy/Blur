import React, { useState } from 'react';
import { useRadius } from '../context/RadiusContext';
import { useIdentity } from '../context/IdentityContext';
import { MapPin, Lock } from 'lucide-react';
import PremiumModal from './premium/PremiumModal';

const RadiusControl = () => {
  const { radius, setRadius } = useRadius();
  const { profile } = useIdentity();
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const radiusOptions = [
    { value: 500, label: '500m', premium: false },
    { value: 1000, label: '1km', premium: false },
    { value: 3000, label: '3km', premium: false },
    { value: 5000, label: '5km', premium: false },
    { value: 10000, label: '10km', premium: true },
    { value: 25000, label: '25km', premium: true },
  ];

  const handleRadiusChange = (value, isPremiumOption) => {
    if (isPremiumOption && !profile?.isPremium) {
      setShowPremiumModal(true);
      setIsOpen(false);
      return;
    }
    setRadius(value);
    setIsOpen(false);
  };

  const currentLabel = radius >= 1000 ? `${radius / 1000}km` : `${radius}m`;

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-black text-[12px] font-bold shadow-[0_4px_15px_rgba(0,240,255,0.3)] hover:scale-105 transition-transform"
        >
          <MapPin size={12} strokeWidth={3} />
          {currentLabel}
        </button>

        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <div className="absolute top-full mt-2 right-0 w-40 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl border border-[var(--glass-border)] rounded-xl shadow-2xl z-50 overflow-hidden animate-slide-down origin-top-right">
              <div className="p-1 flex flex-col gap-0.5">
                {radiusOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => handleRadiusChange(option.value, option.premium)}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-bold transition-colors ${radius === option.value ? 'bg-[var(--primary)] text-black' : 'bg-[var(--glass-bg)] text-[var(--text-muted)] hover:bg-[var(--primary)] hover:text-black border border-[var(--glass-border)] hover:border-[var(--primary)]'}`}
                  >
                    <span>{option.label}</span>
                    {option.premium && !profile?.isPremium && (
                      <Lock size={10} className="text-[var(--accent)]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
        triggerFeature="Extended Radius"
      />
    </>
  );
};

export default RadiusControl;
