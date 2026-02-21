import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import StartScreen from './components/StartScreen';
import StoryScreen from './components/StoryScreen';
import QuestionScreen from './components/QuestionScreen';
import ReactionScreen from './components/ReactionScreen';
import UnlockScreen from './components/UnlockScreen';
import ResultScreen from './components/ResultScreen';
import SecretEnding from './components/SecretEnding';
import FloatingHearts from './components/FloatingHearts';
import { questions as questionsData, story } from './data/questions';

export default function App() {
  const [gameState, setGameState] = useState('start'); // start, story, quiz, reaction, unlock, result, secret_ending
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleStart = () => {
    setGameState('story');
  };

  const handleStoryComplete = () => {
    setGameState('quiz');
  };

  const handleAnswer = (selectedOption) => {
    const currentQuestion = questionsData[currentQuestionIndex];
    const correct = selectedOption === currentQuestion.answer;
    setIsCorrect(correct);
    if (correct) {
      setScore(prev => prev + 1);
    }
    setGameState('reaction');
  };

  const handleReactionNext = () => {
    const currentQuestion = questionsData[currentQuestionIndex];
    if (currentQuestion.unlock && isCorrect) {
      setGameState('unlock');
    } else {
      advanceGame();
    }
  };

  const handleUnlockNext = () => {
    advanceGame();
  };

  const advanceGame = () => {
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questionsData.length) {
      setCurrentQuestionIndex(nextIndex);
      setGameState('quiz');
    } else {
      setGameState('result');
    }
  };

  const handleRestart = () => {
    setGameState('start');
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsCorrect(false);
  };

  const handleRequestSecretEnding = () => {
    setGameState('secret_ending');
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-valentine-50 via-valentine-100 to-valentine-200 flex items-center justify-center font-sans selection:bg-valentine-300 selection:text-white">
      <FloatingHearts />

      <div className="relative z-10 w-full max-w-4xl mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <StartScreen key="start" onStart={handleStart} />
          )}

          {gameState === 'story' && (
            <StoryScreen key="story" storyline={story} onComplete={handleStoryComplete} />
          )}

          {gameState === 'quiz' && (
            <QuestionScreen
              key="quiz"
              questionData={questionsData[currentQuestionIndex]}
              currentQuestionIndex={currentQuestionIndex}
              totalQuestions={questionsData.length}
              score={score}
              onAnswer={handleAnswer}
            />
          )}

          {gameState === 'reaction' && (
            <ReactionScreen
              key="reaction"
              isCorrect={isCorrect}
              reactionText={isCorrect ? questionsData[currentQuestionIndex].correctReaction : questionsData[currentQuestionIndex].wrongReaction}
              onNext={handleReactionNext}
            />
          )}

          {gameState === 'unlock' && (
            <UnlockScreen
              key="unlock"
              content={questionsData[currentQuestionIndex].unlock}
              onNext={handleUnlockNext}
            />
          )}

          {gameState === 'result' && (
            <ResultScreen
              key="result"
              score={score}
              totalQuestions={questionsData.length}
              onRestart={handleRestart}
              onSecretEnding={handleRequestSecretEnding}
            />
          )}

          {gameState === 'secret_ending' && (
            <SecretEnding key="secret" onRestart={handleRestart} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
