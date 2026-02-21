import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Heart } from 'lucide-react';

export default function StoryScreen({ storyline, onComplete }) {
    const [index, setIndex] = useState(0);

    const handleNext = () => {
        if (index < storyline.length - 1) {
            setIndex(index + 1);
        } else {
            onComplete();
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] px-4">
            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.1, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-center max-w-lg"
                >
                    <div className="mb-8 flex justify-center">
                        <Heart className="text-valentine-400 w-12 h-12 animate-pulse" fill="currentColor" />
                    </div>

                    <h2 className="text-4xl md:text-5xl font-romantic text-white drop-shadow-[0_2px_4px_rgba(255,105,180,0.8)] leading-tight p-4">
                        {storyline[index]}
                    </h2>

                    <p className="text-white/60 text-sm mt-6">
                        {index + 1} / {storyline.length}
                    </p>
                </motion.div>
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className="mt-12 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-white/30 transition-all shadow-lg"
            >
                <ChevronRight size={32} />
            </motion.button>
        </div>
    );
}
