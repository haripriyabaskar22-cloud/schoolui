import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Clock, Award, Star, TrendingUp, ArrowRight, LayoutDashboard, Settings, User } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  
  const stats = {
    testsTaken: 0,
    averageScore: '0%',
    timeSpent: '0h',
  };

  if (!user) return null;

  return (
    <div className="flex bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Sidebar - Side Navigation for Professional Look */}
      <aside className="hidden lg:flex flex-col w-80 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 p-8 pt-10">
        <div className="space-y-4 mb-20">
           <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Main Dashboard</p>
           <Link to="/dashboard" className="flex items-center gap-4 px-6 py-4 rounded-3xl bg-blue-600 text-white font-black shadow-xl shadow-blue-500/20">
              <LayoutDashboard className="w-5 h-5" />
              Overview
           </Link>
           <Link to="/courses" className="flex items-center gap-4 px-6 py-4 rounded-3xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all font-bold">
              <BookOpen className="w-5 h-5" />
              Practice Tests
           </Link>
           <Link to="/profile" className="flex items-center gap-4 px-6 py-4 rounded-3xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all font-bold">
              <User className="w-5 h-5" />
              Account
           </Link>
           <Link to="/settings" className="flex items-center gap-4 px-6 py-4 rounded-3xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all font-bold opacity-30 cursor-not-allowed">
              <Settings className="w-5 h-5" />
              Settings
           </Link>
        </div>

        <div className="mt-auto bg-gray-50 dark:bg-gray-800/50 p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800">
           <h4 className="font-black text-gray-900 dark:text-white mb-2">Need Support?</h4>
           <p className="text-sm text-gray-500 mb-4 font-medium">Contact our expert tutors for assistance.</p>
           <button className="w-full py-3 bg-white dark:bg-gray-900 rounded-xl text-blue-600 font-bold border border-blue-100 dark:border-blue-800 shadow-sm">Get Help</button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-6">
                <h1 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter">
                  Hello, {user.name.split(' ')[0]} ⚡
                </h1>
                <Link to="/profile" className="hidden sm:flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-900 rounded-2xl text-sm font-black text-gray-500 hover:text-blue-600 border border-gray-100 dark:border-gray-800 transition-all shadow-sm">
                   <Settings className="w-4 h-4" />
                   Edit Profile
                </Link>
              </div>
              <p className="text-xl text-gray-500 dark:text-gray-400 mt-2 font-medium">Ready to break your personal records today?</p>
            </div>
            <div className="flex bg-white dark:bg-gray-900 p-3 rounded-[2rem] shadow-sm border border-gray-100 dark:border-gray-800 items-center gap-4 px-6">
               <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-yellow-600 fill-yellow-600" />
               </div>
               <div>
                  <p className="text-xs text-gray-400 font-black uppercase tracking-widest leading-none mb-1">XP Points</p>
                  <p className="text-xl font-black text-gray-900 dark:text-white leading-none">1,240</p>
               </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: CheckCircle, label: 'Completed', value: stats.testsTaken, color: 'blue' },
              { icon: TrendingUp, label: 'Avg. Score', value: stats.averageScore, color: 'green' },
              { icon: Clock, label: 'Study Time', value: stats.timeSpent, color: 'purple' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 shadow-sm border border-gray-50 dark:border-gray-800 hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="flex justify-between items-start mb-6">
                   <div className={`p-4 bg-gray-50 dark:bg-gray-800 group-hover:bg-blue-600 group-hover:text-white text-gray-400 rounded-2xl transition-all`}>
                      <item.icon className="w-8 h-8" />
                   </div>
                   <span className="text-xs font-black text-gray-300 uppercase tracking-widest">Live Update</span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 font-black uppercase tracking-widest text-[10px] mb-1">{item.label}</p>
                <h3 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">{item.value}</h3>
              </motion.div>
            ))}
          </div>

          {/* Featured Action Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative overflow-hidden bg-white dark:bg-gray-900 rounded-[4rem] p-12 md:p-16 shadow-2xl border border-gray-100 dark:border-gray-800 group"
          >
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
               <Award className="w-96 h-96" />
            </div>
            
            <div className="relative z-10 text-left max-w-2xl">
              <span className="px-5 py-2 rounded-full border border-blue-100 dark:border-blue-900 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-widest mb-8 inline-block">Recommended Module</span>
              <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter text-gray-900 dark:text-white leading-tight">Mathematics <br /> <span className="text-blue-600">Advanced Tier</span></h2>
              <p className="text-gray-500 dark:text-gray-400 text-xl mb-12 font-medium italic leading-relaxed">
                Ready to crush your previous high score? This module covers advanced calculus and logic patterns.
              </p>
              <Link
                to="/courses"
                className="inline-flex items-center gap-4 bg-blue-600 text-white font-black py-6 px-14 rounded-[2rem] text-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30 active:scale-95 group/btn"
              >
                Start assessment
                <ArrowRight className="w-7 h-7 group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
