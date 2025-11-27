import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const RewardPopup = ({ reward, onClose }) => {
    // reward: { type: 'XP', amount: 50, msg: 'SYSTEM GLITCH DETECTED' }

    return (
        <AnimatePresence>
            {reward && (
                <motion.div
                    initial={{ opacity: 0, y: -50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 50, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onAnimationComplete={() => {
                        setTimeout(onClose, 3000);
                    }}
                    className="fixed top-20 left-0 right-0 z-[60] flex justify-center pointer-events-none"
                >
                    <div className="bg-black/80 border border-[var(--neon-lime)]/50 px-6 py-3 rounded-full shadow-[0_0_30px_rgba(57,255,20,0.4)] backdrop-blur-xl flex items-center gap-3">
                        <div className="bg-[var(--neon-lime)] text-black p-1 rounded-full">
                            <Plus size={12} strokeWidth={4} />
                        </div>
                        <div>
                            <div className="text-xs font-mono text-[var(--neon-lime)] tracking-widest uppercase">
                                {reward.msg}
                            </div>
                            <div className="text-lg font-black italic text-white">
                                +{reward.amount} {reward.type}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default RewardPopup;
