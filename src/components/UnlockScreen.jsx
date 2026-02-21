import React from 'react';
import { motion } from 'framer-motion';
import { Unlock, FileText } from 'lucide-react';

export default function UnlockScreen({ content, onNext }) {
    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass-card p-6 max-w-sm w-full relative mx-4"
        >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-yellow-400 text-white p-3 rounded-full shadow-lg border-4 border-valentine-50">
                <Unlock size={32} />
            </div>

            <div className="mt-8 text-center">
                <h4 className="text-valentine-500 font-heading text-xl mb-1">
                    Kenangan Terbuka! 🔓
                </h4>
                <p className="text-xs text-valentine-400 uppercase tracking-widest mb-6">
                    Fase Selesai
                </p>

                <div className={`rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden shadow-inner ${!content.src ? (content.placeholderColor || 'bg-gray-100') : ''}`}>
                    {content.src ? (
                        <img
                            src={content.src}
                            alt="Kenangan"
                            className="w-full rounded-2xl object-cover max-h-72"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                    ) : null}
                    {/* Fallback shown when no src or src fails to load */}
                    <div
                        className={`w-full aspect-square flex flex-col items-center justify-center p-4 ${content.src ? 'hidden' : ''} ${content.placeholderColor || 'bg-gray-100'}`}
                    >
                        <FileText className="mx-auto mb-2 text-valentine-300" size={48} />
                        <p className="text-valentine-400 italic text-sm">{content.content}</p>
                    </div>
                </div>

                <p className="text-valentine-600 italic text-sm mb-4 px-2">"{content.content}"</p>

                <button
                    onClick={onNext}
                    className="w-full py-3 bg-valentine-500 text-white rounded-xl font-bold hover:bg-valentine-600 transition-colors shadow-md"
                >
                    Simpan & Lanjutkan
                </button>
            </div>
        </motion.div>
    );
}
