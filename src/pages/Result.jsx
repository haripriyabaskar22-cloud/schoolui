import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, RotateCcw, CheckCircle, XCircle, Home } from 'lucide-react';
import { useTest } from '../context/TestContext';

const Result = () => {
  const { score, questions, answers } = useTest();
  const navigate = useNavigate();

  const percentage = (score / questions.length) * 100;
  
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-4xl w-full"
      >
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-12 text-center text-white relative">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Award className="w-20 h-20 mx-auto mb-4 text-yellow-300 drop-shadow-lg" />
              <h1 className="text-4xl font-extrabold mb-2">Test Completed!</h1>
              <p className="text-blue-100 text-lg">Great effort! Here is your final breakdown.</p>
            </motion.div>
          </div>

          <div className="p-8 md:p-12">
            {/* Score Ring */}
            <div className="flex flex-col md:flex-row items-center gap-12 mb-12">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96" cy="96" r="88"
                    className="stroke-gray-100 dark:stroke-gray-700 fill-none"
                    strokeWidth="16"
                  />
                  <motion.circle
                    cx="96" cy="96" r="88"
                    className="stroke-blue-600 dark:stroke-blue-500 fill-none"
                    strokeWidth="16"
                    strokeDasharray={552.92}
                    initial={{ strokeDashoffset: 552.92 }}
                    animate={{ strokeDashoffset: 552.92 - (552.92 * percentage) / 100 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-5xl font-black text-gray-900 dark:text-white">{score}/{questions.length}</span>
                  <span className="text-gray-500 font-bold">{Math.round(percentage)}%</span>
                </div>
              </div>

              <div className="flex-grow grid grid-cols-2 gap-4 w-full">
                <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-3xl border border-green-100 dark:border-green-800/50">
                   <div className="flex items-center gap-3 text-green-600 dark:text-green-400 mb-2">
                     <CheckCircle className="w-6 h-6" />
                     <span className="font-bold">Correct</span>
                   </div>
                   <span className="text-3xl font-black text-gray-900 dark:text-white">{score}</span>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-3xl border border-red-100 dark:border-red-800/50">
                   <div className="flex items-center gap-3 text-red-600 dark:text-red-400 mb-2">
                     <XCircle className="w-6 h-6" />
                     <span className="font-bold">Wrong</span>
                   </div>
                   <span className="text-3xl font-black text-gray-900 dark:text-white">{questions.length - score}</span>
                </div>
              </div>
            </div>

            {/* Questions Review */}
            <div className="space-y-4 mb-10">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white pl-2">Answers Review</h3>
              <div className="max-h-72 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {questions.map((q, idx) => {
                  const isCorrect = answers[q.id] === q.correctAnswer;
                  return (
                    <div key={q.id} className={`p-5 rounded-2xl border flex items-center gap-4 ${
                      isCorrect ? 'bg-white dark:bg-gray-800 border-green-100 dark:border-green-900/30' : 'bg-white dark:bg-gray-800 border-red-100 dark:border-red-900/30'
                    }`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-sm ${
                        isCorrect ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="font-semibold text-gray-800 dark:text-gray-200 truncate">{q.questionText}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">Your: <span className={isCorrect ? 'text-green-500 font-bold' : 'text-red-500 font-bold'}>{answers[q.id] || 'Skipped'}</span></span>
                          {!isCorrect && <span className="text-xs text-green-500 font-bold ml-2">Correct: {q.correctAnswer}</span>}
                        </div>
                      </div>
                      {isCorrect ? <CheckCircle className="w-6 h-6 text-green-500" /> : <XCircle className="w-6 h-6 text-red-500" />}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/courses')}
                className="flex-grow flex items-center justify-center gap-2 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/30"
              >
                <RotateCcw className="w-5 h-5" />
                Restart Another Test
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center justify-center gap-2 py-4 px-8 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
              >
                <Home className="w-5 h-5" />
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Result;
