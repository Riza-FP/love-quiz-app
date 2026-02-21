import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function StartScreen({ onStart }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="text-center px-8 py-12 glass-card max-w-lg mx-4 relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-valentine-300 via-valentine-500 to-valentine-300" />

            <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="inline-block mb-6"
            >
                <Heart className="w-20 h-20 text-valentine-500 mx-auto" fill="currentColor" />
            </motion.div>

            <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl font-romantic text-valentine-600 mb-3 drop-shadow-sm"
            >
                Love Quiz
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-valentine-700 font-body text-lg mb-2"
            >
                Seberapa baik kamu kenal aku? 🥺
            </motion.p>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-valentine-400 font-body text-sm mb-10 italic"
            >
                Jawab dengan jujur ya, sayang...
            </motion.p>

            <motion.button
                onClick={onStart}
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 77, 109, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="px-10 py-4 bg-valentine-500 text-white font-heading text-2xl rounded-full shadow-lg hover:bg-valentine-600 transition-all flex items-center gap-3 mx-auto"
            >
                <Sparkles size={24} />
                Mulai Quiz
            </motion.button>
        </motion.div>
    );
}
