import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Stars } from 'lucide-react';

const FloatingHearts = () => {
    // Generate random hearts and sparkles
    const elements = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        scale: Math.random() * 0.5 + 0.5,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 10,
        rotation: Math.random() * 360,
        type: i % 3 === 0 ? 'sparkle' : i % 5 === 0 ? 'star' : 'heart',
    }));

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {elements.map((el) => (
                <motion.div
                    key={el.id}
                    initial={{
                        y: "120vh",
                        x: `${el.x}vw`,
                        opacity: 0,
                        scale: el.scale,
                        rotate: 0
                    }}
                    animate={{
                        y: "-20vh",
                        opacity: [0, 0.8, 0],
                        rotate: el.rotation + 360
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        delay: el.delay,
                        ease: "linear",
                    }}
                    className="absolute text-valentine-300/40"
                >
                    {el.type === 'heart' && <Heart fill="currentColor" size={40 * el.scale} />}
                    {el.type === 'sparkle' && <Sparkles size={30 * el.scale} className="text-yellow-200/40" />}
                    {el.type === 'star' && <Stars size={20 * el.scale} className="text-white/40" />}
                </motion.div>
            ))}

            {/* Dynamic gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-valentine-50/50 via-transparent to-valentine-100/30 mix-blend-overlay" />
        </div>
    );
};

export default FloatingHearts;
