import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Shield, Cpu, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="relative w-full flex-grow overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <img src="/about_bg.png" alt="School Background" className="absolute inset-0 w-full h-full object-cover object-top opacity-50 dark:opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/40 to-white dark:from-gray-950/10 dark:via-gray-950/40 dark:to-gray-950"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl sm:text-7xl font-black text-gray-900 dark:text-white mb-6"> Our Mission </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-700 dark:text-gray-100 font-bold leading-relaxed drop-shadow-sm">
          We are dedicated to building the world's most precise and interactive MCQ testing environment. 
          Our platform helps students globally master their exams through state-of-the-art simulation and deep analytics.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem]"
        >
          <div className="bg-blue-100 dark:bg-blue-900/40 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6 font-bold">
            <Cpu className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 italic">Next-Gen Simulation</h3>
          <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
            Our engine uses advanced timing and interaction logic to simulate the exact pressure of a competitive exam hall, ensuring you're ready for the real thing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem]"
        >
          <div className="bg-purple-100 dark:bg-purple-900/40 w-16 h-16 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6 font-bold">
            <Target className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 italic">Precision Analytics</h3>
          <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
            Every click is tracked and analyzed. We provide granular feedback on where you excel and where you need focus, turning data into success.
          </p>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-gray-900 dark:bg-blue-950 rounded-[2.5rem] sm:rounded-[4rem] p-8 sm:p-20 text-center text-white"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          <div>
             <h4 className="text-5xl font-black mb-2">10k+</h4>
             <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Tests Taken</p>
          </div>
          <div>
             <h4 className="text-5xl font-black mb-2">99%</h4>
             <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Accuracy</p>
          </div>
          <div>
             <h4 className="text-5xl font-black mb-2">500+</h4>
             <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Questions</p>
          </div>
          <div>
             <h4 className="text-5xl font-black mb-2">24/7</h4>
             <p className="text-blue-400 font-bold uppercase tracking-widest text-sm">Uptime</p>
          </div>
        </div>
      </motion.div>
      </div>
    </div>
  );
};

export default About;
