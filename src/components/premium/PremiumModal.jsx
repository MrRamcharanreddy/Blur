import React, { useState } from 'react';
import { X, Check, Crown, Zap, Shield, Star, MapPin } from 'lucide-react';
import { useIdentity } from '../../context/IdentityContext';
import toast from 'react-hot-toast';

const PremiumModal = ({ isOpen, onClose, triggerFeature = 'Premium Access' }) => {
  const [billingCycle, setBillingCycle] = useState('MONTHLY');
  const { upgradeToPremium } = useIdentity();
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleUpgrade = async () => {
    setIsProcessing(true);
    setTimeout(() => {
      upgradeToPremium();
      setIsProcessing(false);
      onClose();
      toast.success('Welcome to Premium! 👑', {
        style: {
          background: 'linear-gradient(to right, #fbbf24, #d97706)',
          color: '#000',
          fontWeight: 'bold',
        },
        icon: '🎉',
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-[500px] bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e] border-2 border-[var(--glass-border)] rounded-[24px] p-8 shadow-2xl animate-slide-up overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300"
        >
          <X size={24} />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="mb-4 animate-bounce-slow">
            <Crown size={48} className="text-[var(--accent)] fill-[var(--accent)]" />
          </div>
          <h2 className="text-[28px] font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] mb-2">
            Connect City-Wide
          </h2>
          <p className="text-[15px] text-[var(--text-secondary)]">
            Unlock {triggerFeature} and more...
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] hover:border-[var(--primary)] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">
            <div className="p-2 rounded-full bg-[rgba(0,212,255,0.1)] text-[var(--primary)]">
              <MapPin size={20} />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Custom Radius</h4>
              <p className="text-xs text-[var(--text-muted)]">Expand your reach up to 10km</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
            <div className="p-2 rounded-full bg-[rgba(255,0,110,0.1)] text-[var(--secondary)]">
              <Shield size={20} />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Ghost Mode</h4>
              <p className="text-xs text-[var(--text-muted)]">Browse anonymously without a trace</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]">
            <div className="p-2 rounded-full bg-[rgba(255,184,0,0.1)] text-[var(--accent)]">
              <Star size={20} />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Analytics Dashboard</h4>
              <p className="text-xs text-[var(--text-muted)]">See who's viewing your posts</p>
            </div>
          </div>
        </div>

        {/* Pricing Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-black/40 p-1 rounded-full flex relative">
            <button
              onClick={() => setBillingCycle('MONTHLY')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${billingCycle === 'MONTHLY' ? 'bg-[var(--glass-bg)] text-white shadow-lg' : 'text-gray-500'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('ANNUAL')}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${billingCycle === 'ANNUAL' ? 'bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-black shadow-lg' : 'text-gray-500'}`}
            >
              Annual
            </button>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="text-center">
          <div className="mb-6">
            <span className="text-[48px] font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--primary)]">
              {billingCycle === 'ANNUAL' ? '₹333' : '₹499'}
            </span>
            <span className="text-[var(--text-muted)] text-sm">/month</span>
          </div>

          <button
            onClick={handleUpgrade}
            disabled={isProcessing}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] text-black font-bold text-lg shadow-[0_6px_25px_rgba(255,184,0,0.3)] hover:-translate-y-0.5 transition-transform mb-4"
          >
            {isProcessing ? 'Processing...' : 'Go Premium'}
          </button>

          <p className="text-[11px] text-[var(--text-muted)]">
            Cancel anytime • 14-day money-back guarantee
          </p>
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;
