import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RefreshCcw, Trophy } from 'lucide-react';

const questions = [
  {
    q: "What is the unit of electrical resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    a: 2
  },
  {
    q: "According to Ohm's Law, V = ?",
    options: ["I / R", "I × R", "R / I", "I + R"],
    a: 1
  },
  {
    q: "In a resistor color code, what value does the color Black represent?",
    options: ["0", "1", "5", "10"],
    a: 0
  },
  {
    q: "If two 100Ω resistors are connected in series, the total resistance is:",
    options: ["50Ω", "100Ω", "200Ω", "1000Ω"],
    a: 2
  },
  {
    q: "Which type of resistor changes its resistance based on light intensity?",
    options: ["Thermistor", "Potentiometer", "Photoresistor", "Wirewound"],
    a: 2
  }
];

export const Quiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleOptionClick = (idx: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(idx);
    const correct = idx === questions[currentStep].a;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);

    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass p-12 rounded-[40px]"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-emerald-400 font-bold">Question {currentStep + 1}/{questions.length}</span>
              <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-emerald-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-12 leading-tight">{questions[currentStep].q}</h2>

            <div className="space-y-4">
              {questions[currentStep].options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isAnswer = idx === questions[currentStep].a;
                
                let bgColor = "bg-white/5";
                let borderColor = "border-white/10";
                
                if (selectedOption !== null) {
                  if (isAnswer) {
                    bgColor = "bg-emerald-500/20";
                    borderColor = "border-emerald-500/50";
                  } else if (isSelected) {
                    bgColor = "bg-red-500/20";
                    borderColor = "border-red-500/50";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={selectedOption !== null}
                    className={`w-full p-6 rounded-2xl text-left transition-all border-2 flex justify-between items-center ${bgColor} ${borderColor} ${selectedOption === null ? 'hover:bg-white/10 hover:border-white/30' : ''}`}
                  >
                    <span className="text-lg font-medium">{option}</span>
                    {selectedOption !== null && isAnswer && <CheckCircle2 className="text-emerald-400 w-6 h-6" />}
                    {selectedOption !== null && isSelected && !isAnswer && <XCircle className="text-red-400 w-6 h-6" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-16 rounded-[40px] text-center"
          >
            <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-8">
              <Trophy className="text-emerald-400 w-12 h-12" />
            </div>
            <h2 className="text-4xl font-bold mb-4">Quiz Completed!</h2>
            <p className="text-white/50 text-xl mb-12">You scored <span className="text-emerald-400 font-bold">{score}</span> out of {questions.length}</p>
            
            <button 
              onClick={resetQuiz}
              className="px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl transition-all flex items-center gap-2 mx-auto"
            >
              <RefreshCcw className="w-5 h-5" />
              Try Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
