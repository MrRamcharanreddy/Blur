import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { MapPin, Shield, Flame, ArrowRight, Zap } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const handleComplete = () => {
    localStorage.setItem('echo_onboarding_seen', 'true');
    navigate('/');
  };

  const slides = [
    {
      id: 0,
      icon: (
        <MapPin size={64} className="text-[var(--primary)] drop-shadow-[0_0_15px_var(--primary)]" />
      ),
      title: 'Hyperlocal Radius',
      description: 'Connect with people within your immediate vicinity. Your world, right now.',
      color: 'from-blue-600 to-cyan-400',
    },
    {
      id: 1,
      icon: (
        <Shield
          size={64}
          className="text-[var(--secondary)] drop-shadow-[0_0_15px_var(--secondary)]"
        />
      ),
      title: 'Real or Anon',
      description:
        'Toggle your identity instantly. Be yourself for connections, or go Incognito for confessions.',
      color: 'from-purple-600 to-pink-400',
    },
    {
      id: 2,
      icon: (
        <Flame size={64} className="text-[var(--accent)] drop-shadow-[0_0_15px_var(--accent)]" />
      ),
      title: 'Hype to Trend',
      description: 'Push content to the top. The more hype, the further it travels.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 z-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center text-center max-w-xs"
          >
            <div
              className={`mb-8 p-8 rounded-3xl bg-gradient-to-br ${slides[step].color} bg-opacity-10 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl`}
            >
              {slides[step].icon}
            </div>

            <h1 className="text-4xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              {slides[step].title}
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed font-medium">
              {slides[step].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="p-8 z-10 flex flex-col gap-6">
        {/* Pagination Dots */}
        <div className="flex justify-center gap-3">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-white shadow-[0_0_10px_white]' : 'w-2 bg-gray-800'}`}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            if (step < slides.length - 1) {
              setStep(step + 1);
            } else {
              handleComplete();
            }
          }}
          className="w-full py-4 bg-white text-black rounded-2xl font-bold text-xl shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group"
        >
          {step < slides.length - 1 ? (
            <>
              Next{' '}
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </>
          ) : (
            <>
              Enter the City <Zap size={20} className="fill-black" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Welcome;
