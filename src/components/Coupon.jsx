import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, X } from 'lucide-react';

export default function Coupon({ onClose }) {
    return (
        <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                className="bg-white rounded-3xl p-8 max-w-sm w-full relative overflow-hidden border-4 border-valentine-300"
                style={{ boxShadow: '0 0 50px rgba(255, 77, 109, 0.5)' }}
                onClick={(e) => e.stopPropagation()}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
            >
                {/* Decorative circles for coupon look */}
                <div className="absolute -left-4 top-1/2 w-8 h-8 bg-valentine-100 rounded-full -translate-y-1/2" />
                <div className="absolute -right-4 top-1/2 w-8 h-8 bg-valentine-100 rounded-full -translate-y-1/2" />

                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 p-2 text-valentine-400 hover:text-valentine-600 transition-colors"
                >
                    <X />
                </button>

                <div className="text-center space-y-4 border-2 border-dashed border-valentine-200 rounded-2xl p-6 bg-valentine-50/50">
                    <div className="flex justify-center text-valentine-500 mb-2">
                        <Ticket size={48} />
                    </div>

                    <h3 className="text-3xl font-heading text-valentine-600 transform -rotate-2">
                        Kupon Cinta
                    </h3>

                    <div className="py-4">
                        <p className="text-valentine-800 font-body text-lg font-bold">
                            Bisa ditukar dengan:
                        </p>
                        <p className="text-2xl text-valentine-500 font-romantic mt-2">
                            Satu Makan Malam Romantis 🍝
                        </p>
                        <p className="text-xs text-valentine-400 mt-4 italic">
                            *Berlaku selamanya & selalu*
                        </p>
                    </div>
                </div>

                <p className="text-center text-valentine-400 text-sm mt-6 animate-pulse">
                    Ketuk di mana saja untuk menutup
                </p>
            </motion.div>
        </motion.div>
    );
}
