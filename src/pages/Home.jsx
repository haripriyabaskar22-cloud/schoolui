import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Shield, Rocket, Target, Star, Layers, Activity, Clock, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockCourses } from '../data/mock';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="flex-grow flex flex-col items-center -mt-20 bg-white dark:bg-gray-950 transition-colors duration-500 w-full min-h-screen relative overflow-hidden">
      
      {/* Background Polish */}
      <div className="absolute top-0 left-0 w-full h-[1000px] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-50/40 via-white to-transparent dark:from-blue-900/10 dark:via-gray-950 dark:to-transparent pointer-events-none"></div>
      
      {/* Premium Blobs */}
      <div className="absolute top-40 -left-64 w-[700px] h-[700px] bg-blue-500/10 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 dark:opacity-5 animate-blob"></div>
      <div className="absolute bottom-40 -right-64 w-[700px] h-[700px] bg-purple-500/10 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 dark:opacity-5 animate-blob animation-delay-4000"></div>

      {/* Hero Section */}
      <main className="z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-48 text-center pb-32">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           className="px-6 py-2.5 rounded-full bg-white dark:bg-gray-900 shadow-2xl shadow-blue-500/10 border border-gray-100 dark:border-gray-800 mb-10 inline-flex items-center gap-2 group cursor-default"
        >
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 group-hover:rotate-45 transition-transform" />
          <span className="text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-[0.2em]">Top Rated Exam Platform 2026</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-[1000] tracking-tighter text-gray-900 dark:text-white mb-10 leading-[0.9] flex flex-col gap-2">
            <span>PRECISE.</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">PROFESSIONAL.</span>
            <span>POWERFUL.</span>
          </h1>
          <p className="max-w-2xl text-xl md:text-3xl text-gray-400 dark:text-gray-500 mx-auto font-medium leading-relaxed mb-16 px-4">
            The elite simulator for competitive benchmarks. 
            Join thousands of students mastering complex assessments daily.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          {user ? (
            <Link
              to="/dashboard"
              className="px-14 py-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-[2rem] text-2xl shadow-2xl hover:scale-105 transition-all flex items-center gap-4"
            >
              Enter Dashboard
              <ArrowRight className="w-7 h-7" />
            </Link>
          ) : (
            <>
              <Link
                to="/signup"
                className="px-14 py-6 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-[2.5rem] text-2xl shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-4 group"
              >
                Join Now
                <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="px-14 py-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-black rounded-[2.5rem] text-2xl border-2 border-gray-100 dark:border-gray-800 hover:border-blue-500 transition-all"
              >
                Learn More
              </Link>
            </>
          )}
        </motion.div>
      </main>

      {/* NEW: Course Overview Section (As requested) */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-32 bg-gray-50/50 dark:bg-blue-900/10 rounded-[4rem] mb-32 border border-gray-100 dark:border-blue-900/20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 px-8">
           <div className="max-w-xl text-left">
              <span className="text-blue-600 font-black uppercase tracking-widest text-sm mb-4 block">Our Curriculum</span>
              <h2 className="text-5xl font-[1000] text-gray-900 dark:text-white leading-tight">Expertly curated <br /> course modules.</h2>
           </div>
           <Link to="/courses" className="flex items-center gap-2 group text-xl font-bold text-gray-500 hover:text-blue-600 transition-colors">
              Explore all courses
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-4">
          {mockCourses.map((course, idx) => (
            <motion.div
               key={course.id}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.2 }}
               className="bg-white dark:bg-gray-900 p-10 rounded-[3rem] shadow-xl border border-gray-50 dark:border-gray-800 flex flex-col items-start text-left"
            >
               <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 mb-8 font-bold">
                 <Layers className="w-8 h-8" />
               </div>
               <h4 className="text-3xl font-black mb-4 text-gray-900 dark:text-white">{course.title}</h4>
               <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 leading-relaxed italic">{course.description}</p>
               <div className="flex items-center gap-6 mt-auto">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
                     <Activity className="w-4 h-4" />
                     {course.questionCount} Questions
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-400">
                     <Clock className="w-4 h-4" />
                     {course.duration} Mins
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Bar */}
      <div className="w-full bg-white dark:bg-gray-950 py-16 border-t border-gray-100 dark:border-gray-900">
         <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-16 md:gap-32 opacity-25 grayscale hover:grayscale-0 transition-all duration-700">
            <Shield className="w-12 h-12" />
            <Rocket className="w-12 h-12" />
            <Target className="w-12 h-12" />
            <Award className="w-12 h-12" />
            <BookOpen className="w-12 h-12" />
         </div>
      </div>
    </div>
  );
};

export default Home;
