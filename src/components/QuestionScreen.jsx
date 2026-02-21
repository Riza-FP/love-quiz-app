import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import HeartMeter from './HeartMeter';

export default function QuestionScreen({ questionData, currentQuestionIndex, totalQuestions, score, onAnswer }) {
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const handleOptionClick = (option) => {
        if (isAnswered) return;

        setSelectedOption(option);
        setIsAnswered(true);

        setTimeout(() => {
            onAnswer(option);
            setSelectedOption(null);
            setIsAnswered(false);
        }, 1000);
    };

    const containerVariants = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, x: -50, transition: { duration: 0.3 } }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-2xl px-4"
        >
            <HeartMeter current={score} total={totalQuestions} />

            <div className="glass-card p-8 md:p-10 relative overflow-hidden mt-4">
                <div className="absolute top-0 right-0 w-32 h-32 bg-valentine-200 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-valentine-300 rounded-full blur-2xl opacity-30 translate-y-1/2 -translate-x-1/2" />

                <h2 className="text-2xl md:text-3xl font-heading text-valentine-800 mb-8 text-center leading-relaxed drop-shadow-sm">
                    {questionData.question}
                </h2>

                <div className="grid grid-cols-1 gap-3">
                    {questionData.options.map((option, index) => {
                        const isSelected = selectedOption === option;
                        const isCorrect = option === questionData.answer;

                        let optionClass = "bg-white/60 border-white text-valentine-700";
                        if (isAnswered) {
                            if (isSelected && isCorrect) optionClass = "bg-green-100 border-green-400 text-green-700";
                            else if (isSelected && !isCorrect) optionClass = "bg-red-100 border-red-400 text-red-700";
                        }

                        return (
                            <motion.button
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 + 0.2 }}
                                whileHover={!isAnswered ? { scale: 1.02 } : {}}
                                whileTap={!isAnswered ? { scale: 0.98 } : {}}
                                onClick={() => handleOptionClick(option)}
                                disabled={isAnswered}
                                className={`p-4 rounded-xl text-base font-body transition-all duration-300 border-2 text-left ${optionClass} ${isSelected ? 'shadow-md' : 'hover:border-valentine-300'}`}
                            >
                                <div className="flex justify-between items-center w-full">
                                    <span className="font-semibold">{option}</span>
                                    {isAnswered && isSelected && isCorrect && <Check className="text-green-600 flex-shrink-0" />}
                                    {isAnswered && isSelected && !isCorrect && <X className="text-red-600 flex-shrink-0" />}
                                </div>
                            </motion.button>
                        );
                    })}
                </div>

                <div className="mt-6 text-center text-valentine-400 text-sm">
                    Pertanyaan {currentQuestionIndex + 1} dari {totalQuestions}
                </div>
            </div>
        </motion.div>
    );
}
