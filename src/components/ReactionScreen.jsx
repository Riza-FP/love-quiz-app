import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

export default function ReactionScreen({ isCorrect, reactionText, onNext }) {
    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-8 max-w-md w-full mx-4 text-center relative overflow-hidden"
        >
            <div className={`absolute top-0 left-0 w-full h-2 ${isCorrect ? 'bg-green-400' : 'bg-red-400'}`} />

            <div className="mb-6 flex justify-center">
                {isCorrect ? (
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring" }}
                        className="text-green-500 bg-green-100 p-4 rounded-full"
                    >
                        <CheckCircle size={64} />
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring" }}
                        className="text-red-500 bg-red-100 p-4 rounded-full"
                    >
                        <XCircle size={64} />
                    </motion.div>
                )}
            </div>

            <h3 className={`text-3xl font-heading mb-4 ${isCorrect ? 'text-green-600' : 'text-red-500'}`}>
                {isCorrect ? "Benar! 🎉" : "Salah! 🙈"}
            </h3>

            <p className="text-xl text-valentine-800 font-body mb-8 leading-relaxed">
                "{reactionText}"
            </p>

            <button
                onClick={onNext}
                className="glass-button px-8 py-3 rounded-full text-valentine-700 font-bold text-lg w-full"
            >
                Lanjutkan
            </button>
        </motion.div>
    );
}
