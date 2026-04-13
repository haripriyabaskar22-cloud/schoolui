import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { useTest } from '../context/TestContext';

const Test = () => {
  const { 
    questions, 
    currentQuestionIndex, 
    answers, 
    selectAnswer, 
    nextQuestion, 
    prevQuestion, 
    finishTest,
    timeRemaining,
    setTimeRemaining 
  } = useTest();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (questions.length === 0) {
      navigate('/courses');
      return;
    }

    // Prevent Back Navigation during test
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      window.history.pushState(null, '', window.location.href);
      setShowConfirm(true); // Alert rather than navigating back
    };
    window.addEventListener('popstate', handlePopState);

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishTest();
          navigate('/result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [questions, navigate, setTimeRemaining, finishTest]);

  const currentQuestion = questions[currentQuestionIndex];
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const activeOption = answers[currentQuestion?.id];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleFinish = () => {
    finishTest();
    navigate('/result');
  };

  if (!currentQuestion) return null;

  return (
    <div className="flex-grow flex flex-col bg-gray-50 dark:bg-gray-950 p-4 md:p-8">
      {/* Header / Timer */}
      <div className="max-w-4xl mx-auto w-full mb-8 flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 sticky top-20 z-10 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center font-bold">
            {currentQuestionIndex + 1}
          </div>
          <span className="text-gray-500 dark:text-gray-400 font-medium">Question {currentQuestionIndex + 1} of {questions.length}</span>
        </div>
        
        <div className={`flex items-center gap-2 px-6 py-2 rounded-full font-mono text-lg font-bold ${
          timeRemaining < 60 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
        }`}>
          <Clock className="w-5 h-5" />
          {formatTime(timeRemaining)}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto w-full mb-8 h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-blue-600 dark:bg-blue-500 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"
        />
      </div>

      {/* Question Card */}
      <main className="max-w-4xl mx-auto w-full flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass p-8 md:p-12 rounded-3xl shadow-xl border border-white/50 dark:border-gray-800 flex-grow"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-relaxed mb-10">
              {currentQuestion.questionText}
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => selectAnswer(currentQuestion.id, option)}
                  className={`group relative flex items-center p-6 rounded-2xl border-2 transition-all duration-200 text-left ${
                    activeOption === option
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-500'
                      : 'border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-gray-700 hover:bg-white dark:hover:bg-gray-800'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold mr-4 transition-colors ${
                    activeOption === option 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className={`text-lg transition-colors ${
                    activeOption === option ? 'text-blue-900 dark:text-blue-100 font-semibold' : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {option}
                  </span>
                  {activeOption === option && (
                    <div className="absolute right-6">
                      <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-10 mb-20 gap-4">
          <button
            onClick={prevQuestion}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold hover:shadow-md disabled:opacity-30 disabled:hover:shadow-none transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          {currentQuestionIndex === questions.length - 1 ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="px-10 py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg shadow-green-500/30 transform hover:-translate-y-1 transition-all"
            >
              Finish Test
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="flex items-center gap-2 px-10 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/30 transform hover:-translate-y-1 transition-all"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </main>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-gray-900 p-8 rounded-3xl max-w-sm w-full shadow-2xl text-center"
          >
            <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Ready to submit?</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              You've answered {Object.keys(answers).length} of {questions.length} questions.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={handleFinish}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all"
              >
                Yes, Submit Test
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="w-full py-4 text-gray-500 dark:text-gray-400 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl transition-all"
              >
                Go Back
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Test;
