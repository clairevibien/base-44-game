import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Watch, Heart, Activity, Brain, Zap, Trophy, RotateCcw, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "What is the most common sensor used in wearable devices to measure heart rate?",
    options: [
      "Electrocardiogram (ECG)",
      "Photoplethysmography (PPG)",
      "Accelerometer",
      "Gyroscope"
    ],
    correct: 1,
    explanation: "PPG sensors use light to detect blood volume changes in microvascular tissue, making them ideal for continuous heart rate monitoring in smartwatches and fitness bands.",
    icon: Heart
  },
  {
    id: 2,
    question: "Which metric do most fitness wearables use to estimate calories burned throughout the day?",
    options: [
      "Body temperature alone",
      "Heart rate variability only",
      "Combination of accelerometer data, heart rate, and user demographics",
      "GPS location data"
    ],
    correct: 2,
    explanation: "Modern wearables combine motion data from accelerometers with heart rate measurements and user info (age, weight, height) to estimate metabolic expenditure more accurately.",
    icon: Activity
  },
  {
    id: 3,
    question: "What does HRV (Heart Rate Variability) measured by wearables indicate about health?",
    options: [
      "Blood oxygen levels",
      "Autonomic nervous system function and stress levels",
      "Number of steps taken",
      "Body fat percentage"
    ],
    correct: 1,
    explanation: "HRV reflects the variation in time between heartbeats and is a key biomarker for autonomic nervous system balance, stress recovery, and overall cardiovascular health.",
    icon: Brain
  },
  {
    id: 4,
    question: "What is a major challenge in collecting biomedical data from consumer wearables?",
    options: [
      "Devices are too expensive",
      "Motion artifacts and signal noise during daily activities",
      "Wearables can only work indoors",
      "Data can only be stored for 24 hours"
    ],
    correct: 1,
    explanation: "Movement during daily activities creates motion artifacts that can corrupt sensor signals, making accurate data extraction a significant signal processing challenge.",
    icon: Zap
  },
  {
    id: 5,
    question: "Which wearable technology is FDA-cleared for detecting atrial fibrillation (AFib)?",
    options: [
      "Basic pedometer",
      "Apple Watch ECG feature",
      "Standard fitness band step counter",
      "Sleep tracking pillow sensor"
    ],
    correct: 1,
    explanation: "The Apple Watch's ECG app received FDA clearance in 2018 for detecting AFib, marking a milestone for consumer wearables in clinical-grade cardiac monitoring.",
    icon: Watch
  }
];

export default function Home() {
  const [gameState, setGameState] = useState('intro'); // intro, playing, results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const startGame = () => {
    setGameState('playing');
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
  };

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    const isCorrect = index === questions[currentQuestion].correct;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setAnswers(prev => [...prev, { questionId: currentQuestion, selected: index, correct: isCorrect }]);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setGameState('results');
    }
  };

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + (showExplanation ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-16">
        
        <AnimatePresence mode="wait">
          {gameState === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              <motion.div 
                className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-teal-500 to-teal-600 shadow-2xl shadow-teal-500/30 mb-8"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Watch className="w-12 h-12 text-white" />
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 tracking-tight">
                Wearable Tech
                <span className="block text-teal-600">Quiz Challenge</span>
              </h1>
              
              <p className="text-lg text-slate-500 mb-10 max-w-md mx-auto leading-relaxed">
                Test your knowledge on biomedical data science and wearable devices. 5 questions, endless learning.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-10">
                {[
                  { icon: Heart, label: "Heart Rate" },
                  { icon: Activity, label: "Fitness" },
                  { icon: Brain, label: "Health AI" }
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100"
                  >
                    <item.icon className="w-4 h-4 text-teal-500" />
                    <span className="text-sm font-medium text-slate-600">{item.label}</span>
                  </motion.div>
                ))}
              </div>
              
              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-10 py-6 rounded-2xl text-lg font-semibold shadow-xl shadow-teal-500/25 transition-all hover:shadow-2xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
              >
                Start Quiz
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Progress Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-slate-500">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                  <span className="text-sm font-semibold text-teal-600">
                    Score: {score}/{questions.length}
                  </span>
                </div>
                <Progress value={progress} className="h-2 bg-slate-200" />
              </div>

              {/* Question Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-white border-0 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
                    {/* Question Header */}
                    <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                          <question.icon className="w-7 h-7 text-white" />
                        </div>
                        <h2 className="text-xl md:text-2xl font-semibold text-white leading-snug flex-1">
                          {question.question}
                        </h2>
                      </div>
                    </div>

                    {/* Options */}
                    <div className="p-6 space-y-3">
                      {question.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === question.correct;
                        const showResult = showExplanation;
                        
                        let optionStyle = "bg-slate-50 border-slate-200 hover:border-teal-300 hover:bg-teal-50/50";
                        if (showResult) {
                          if (isCorrect) {
                            optionStyle = "bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400/20";
                          } else if (isSelected && !isCorrect) {
                            optionStyle = "bg-red-50 border-red-400 ring-2 ring-red-400/20";
                          } else {
                            optionStyle = "bg-slate-50 border-slate-200 opacity-50";
                          }
                        }
                        
                        return (
                          <motion.button
                            key={index}
                            onClick={() => handleAnswer(index)}
                            disabled={showExplanation}
                            whileHover={!showExplanation ? { scale: 1.01 } : {}}
                            whileTap={!showExplanation ? { scale: 0.99 } : {}}
                            className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${optionStyle}`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                                showResult && isCorrect 
                                  ? 'bg-emerald-500 text-white' 
                                  : showResult && isSelected && !isCorrect
                                    ? 'bg-red-500 text-white'
                                    : 'bg-slate-200 text-slate-600'
                              }`}>
                                {showResult && isCorrect ? (
                                  <CheckCircle2 className="w-5 h-5" />
                                ) : showResult && isSelected && !isCorrect ? (
                                  <XCircle className="w-5 h-5" />
                                ) : (
                                  String.fromCharCode(65 + index)
                                )}
                              </span>
                              <span className={`font-medium ${
                                showResult && isCorrect 
                                  ? 'text-emerald-700' 
                                  : showResult && isSelected && !isCorrect
                                    ? 'text-red-700'
                                    : 'text-slate-700'
                              }`}>
                                {option}
                              </span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    <AnimatePresence>
                      {showExplanation && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-slate-100"
                        >
                          <div className="p-6 bg-slate-50/50">
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                                <Brain className="w-4 h-4 text-amber-600" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-700 mb-1">Did you know?</p>
                                <p className="text-sm text-slate-600 leading-relaxed">{question.explanation}</p>
                              </div>
                            </div>
                            
                            <Button
                              onClick={nextQuestion}
                              className="w-full mt-6 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-xl py-5 font-semibold"
                            >
                              {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'}
                              <ChevronRight className="w-5 h-5 ml-2" />
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-2xl shadow-orange-500/30 mb-8"
              >
                <Trophy className="w-14 h-14 text-white" />
              </motion.div>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                Quiz Complete!
              </h2>
              
              <p className="text-slate-500 mb-8">
                You've finished the Wearable Tech Challenge
              </p>

              <Card className="bg-white border-0 shadow-xl shadow-slate-200/50 rounded-3xl p-8 mb-8">
                <div className="text-6xl font-bold bg-gradient-to-r from-teal-500 to-teal-600 bg-clip-text text-transparent mb-2">
                  {score}/{questions.length}
                </div>
                <p className="text-slate-500 mb-6">
                  {score === 5 ? "Perfect score! You're a wearable tech expert!" :
                   score >= 4 ? "Excellent! You really know your stuff!" :
                   score >= 3 ? "Good job! You're on the right track!" :
                   score >= 2 ? "Not bad! Keep learning about wearables!" :
                   "Keep exploring the world of wearable tech!"}
                </p>

                <div className="grid grid-cols-5 gap-2 mb-6">
                  {answers.map((answer, i) => (
                    <div
                      key={i}
                      className={`h-3 rounded-full ${answer.correct ? 'bg-emerald-400' : 'bg-red-400'}`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-slate-600">Correct: {score}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="text-slate-600">Incorrect: {questions.length - score}</span>
                  </div>
                </div>
              </Card>

              <Button
                onClick={startGame}
                size="lg"
                className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-10 py-6 rounded-2xl text-lg font-semibold shadow-xl shadow-teal-500/25"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Play Again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}