import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Award, Gift, Check, Lock } from 'lucide-react';
import Coupon from './Coupon';

export default function ResultScreen({ score, totalQuestions, onRestart, onSecretEnding }) {
    const [showCoupon, setShowCoupon] = useState(false);
    const [showRewardButton, setShowRewardButton] = useState(false);
    const [isClaimed, setIsClaimed] = useState(false);

    const percentage = (score / totalQuestions) * 100;
    const isHighScore = percentage >= 80;

    useEffect(() => {
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ff4d6d', '#c9184a', '#ffccd5'] });
            confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ff4d6d', '#c9184a', '#ffccd5'] });
            if (Date.now() < end) requestAnimationFrame(frame);
        };
        frame();

        if (isHighScore) {
            setTimeout(() => setShowRewardButton(true), 1500);
        }
    }, [score, totalQuestions, isHighScore]);

    const getMessage = () => {
        if (percentage === 100) return "Pasangan Jiwa! Sempurna! 💖";
        if (percentage >= 80) return "Luar Biasa Sayangku! 🥰";
        if (percentage >= 60) return "Lumayan Nih! 😘";
        return "Masih Perlu Belajar! 😅";
    };

    const handleClaim = () => {
        setShowCoupon(true);
        setIsClaimed(true);
    };

    return (
        <>
            <AnimatePresence>
                {showCoupon && <Coupon onClose={() => setShowCoupon(false)} />}
            </AnimatePresence>

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center px-8 py-12 glass-card max-w-lg mx-4 relative overflow-hidden flex flex-col items-center"
            >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-valentine-300 via-valentine-500 to-valentine-300" />

                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="inline-block mb-6 p-4 rounded-full bg-valentine-100/50 backdrop-blur-sm"
                >
                    <Award className="w-16 h-16 text-valentine-500" />
                </motion.div>

                <h2 className="text-5xl font-romantic text-valentine-600 mb-2 drop-shadow-sm">
                    Quiz Selesai!
                </h2>

                <div className="py-8 my-6 bg-white/30 rounded-2xl border border-white/40 w-full">
                    <p className="text-valentine-800 mb-2 uppercase tracking-widest text-xs">
                        Skormu
                    </p>
                    <div className="flex justify-center items-end gap-2 text-valentine-600 font-heading leading-none">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-8xl"
                        >
                            {score}
                        </motion.span>
                        <span className="text-4xl opacity-60 mb-2">/{totalQuestions}</span>
                    </div>
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-2xl font-romantic text-valentine-700 mb-8"
                >
                    {getMessage()}
                </motion.p>

                <div className="flex flex-col gap-4 w-full">
                    <AnimatePresence>
                        {showRewardButton && (
                            <>
                                {!showCoupon && (
                                    <motion.button
                                        initial={{ scale: 0, height: 0 }}
                                        animate={{ scale: 1, height: 'auto' }}
                                        exit={{ scale: 0, height: 0 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleClaim}
                                        className={`px-8 py-4 font-heading text-xl rounded-full shadow-lg transition-all flex items-center justify-center gap-3 w-full ${isClaimed
                                            ? "bg-green-500 text-white hover:bg-green-600 shadow-green-400/50"
                                            : "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white hover:shadow-yellow-400/50 animate-bounce"
                                            }`}
                                    >
                                        {isClaimed ? (
                                            <><Check size={24} /> Hadiah Diklaim</>
                                        ) : (
                                            <><Gift size={24} /> Klaim Hadiah</>
                                        )}
                                    </motion.button>
                                )}

                                <motion.button
                                    initial={{ scale: 0, height: 0 }}
                                    animate={{ scale: 1, height: 'auto' }}
                                    transition={{ delay: 0.5 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={onSecretEnding}
                                    className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-heading text-xl rounded-full shadow-lg hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-3 w-full border-2 border-white/30"
                                >
                                    <Lock size={20} /> Buka Ending Rahasia 🤫
                                </motion.button>
                            </>
                        )}
                    </AnimatePresence>

                    <motion.button
                        onClick={onRestart}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-4 bg-valentine-600 text-white font-heading text-xl rounded-full shadow-lg hover:shadow-valentine-400/50 hover:bg-valentine-700 transition-all flex items-center justify-center gap-3 w-full"
                    >
                        <RefreshCw size={24} /> Main Lagi
                    </motion.button>
                </div>
            </motion.div>
        </>
    );
}
