import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function HeartMeter({ current, total }) {
    const percentage = Math.min(100, Math.max(0, (current / total) * 100));

    return (
        <div className="w-full max-w-md mx-auto mb-4">
            <div className="flex justify-between items-center mb-2 px-2">
                <span className="text-valentine-600 font-heading text-lg">Level Cinta</span>
                <span className="text-valentine-500 font-bold">{Math.round(percentage)}%</span>
            </div>

            <div className="h-6 bg-white/50 backdrop-blur-sm rounded-full border border-white/60 overflow-hidden relative shadow-inner">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, type: "spring", bounce: 0 }}
                    className="h-full bg-gradient-to-r from-valentine-300 via-valentine-500 to-valentine-600 relative"
                >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3">
                        <Heart size={16} fill="white" className="text-white animate-pulse" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
