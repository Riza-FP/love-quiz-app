import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function SecretEnding({ onRestart }) {
    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1.5 }}
                className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-10 text-center text-white max-w-sm w-full relative"
                style={{ boxShadow: '0 0 100px rgba(255, 20, 147, 0.8)' }}
            >
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="flex justify-center mb-6"
                >
                    <Heart size={72} fill="white" className="text-white/80" />
                </motion.div>

                <h1 className="text-4xl md:text-5xl font-romantic leading-tight mb-4">
                    Maukah kamu menjadi kekasihku selamanya?
                </h1>
                <p className="text-white/70 text-sm mb-8">— Dengan sepenuh hati, Riza ❤️</p>

                <div className="flex gap-4 justify-center">
                    <button
                        onClick={onRestart}
                        className="px-8 py-3 bg-white text-rose-600 rounded-full font-bold text-xl hover:bg-rose-50 transition-colors shadow-lg"
                    >
                        Iya! ❤️
                    </button>
                    <button
                        onClick={onRestart}
                        className="px-8 py-3 bg-rose-800/50 text-white/70 rounded-full font-bold text-xl hover:bg-rose-800 transition-colors"
                    >
                        Iya (Pasti)
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
