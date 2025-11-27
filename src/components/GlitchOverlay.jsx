import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GlitchOverlay = ({ active }) => {
    return (
        <AnimatePresence>
            {active && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[70] bg-[var(--neon-cyan)]/10 mix-blend-color-dodge pointer-events-none"
                >
                    <div className="w-full h-full bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] opacity-10 bg-cover" />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default GlitchOverlay;
