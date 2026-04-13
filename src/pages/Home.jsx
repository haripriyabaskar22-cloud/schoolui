import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowRight, Shield, Rocket, Target, Star, Layers, Activity, Clock, Award, CheckCircle, Zap, MessageSquare, ChevronDown, Search, Brain, Plus, Minus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockCourses } from '../data/mock';

const Home = () => {
  const { user } = useAuth();
  const [activeFaq, setActiveFaq] = React.useState(null);

  return (
    <div className="flex-grow flex flex-col items-center -mt-20 bg-white dark:bg-gray-950 transition-colors duration-500 w-full min-h-screen relative overflow-hidden">
      
      {/* Background Polish */}
      <div 
        className="absolute top-0 left-0 w-full h-[100vh] pointer-events-none"
        style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)' }}
      >
        <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Book Background" className="absolute inset-0 w-full h-full object-cover object-center opacity-30 dark:opacity-20" />
      </div>
      
      {/* Hero Section */}
      <main className="z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-48 text-center pb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <h1 className="text-4xl sm:text-7xl md:text-9xl font-[1000] tracking-tighter text-gray-900 dark:text-white mb-6 sm:mb-10 leading-[0.9] flex flex-col gap-1 sm:gap-2 relative z-10">
            <span>PRECISE</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">ACADEMIC</span>
            <span>POWERFUL</span>
          </h1>
          <p className="max-w-2xl text-xl md:text-3xl text-gray-900 dark:text-white mx-auto font-bold leading-relaxed mb-16 px-4 drop-shadow-sm">
            SchoolAcademy is the elite simulator for competitive benchmarks. 
            Join thousands of students mastering complex assessments with precision and speed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 px-4">
            {user ? (
              <Link
                to="/dashboard"
                className="w-full sm:w-auto px-8 sm:px-14 py-4 sm:py-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl sm:rounded-[2rem] text-xl sm:text-2xl shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-4"
              >
                Enter Dashboard
                <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7" />
              </Link>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="w-full sm:w-auto px-8 sm:px-14 py-4 sm:py-6 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl sm:rounded-[2.5rem] text-xl sm:text-2xl shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4 group"
                >
                  Join Now
                  <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-2 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="w-full sm:w-auto px-8 sm:px-14 py-4 sm:py-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-black rounded-2xl sm:rounded-[2.5rem] text-xl sm:text-2xl border-2 border-gray-100 dark:border-gray-800 hover:border-blue-500 transition-all font-bold shadow-sm flex items-center justify-center"
                >
                  Learn More
                </Link>
              </>
            )}
          </div>

          {/* Animated Stats Bar */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
               visible: { transition: { staggerChildren: 0.3 } },
               hidden: {}
            }}
            className="mt-32 mb-16 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 max-w-6xl mx-auto px-4"
          >
            {[
              { value: "10,000+", label: "Active Students", color: "text-white", bg: "bg-gradient-to-br from-blue-500 to-blue-700", shadow: "shadow-blue-500/50" },
              { value: "98%", label: "Success Rate", color: "text-white", bg: "bg-gradient-to-br from-indigo-500 to-indigo-700", shadow: "shadow-indigo-500/50" },
              { value: "24/7", label: "Expert Support", color: "text-white", bg: "bg-gradient-to-br from-purple-500 to-purple-700", shadow: "shadow-purple-500/50" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={{
                   hidden: { opacity: 0, y: 100, rotateX: -45, scale: 0.8 },
                   visible: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { type: "spring", bounce: 0.5, duration: 2 } }
                }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -20,
                  rotate: [0, -3, 3, -3, 0],
                  transition: { rotate: { repeat: Infinity, duration: 0.8 } }
                }}
                className={`relative overflow-hidden p-10 rounded-[2.5rem] shadow-2xl ${stat.shadow} ${stat.bg} flex flex-col items-center justify-center transform-gpu`}
              >
                {/* Background animated highlight */}
                <motion.div 
                  className="absolute inset-0 bg-white/20 blur-xl rounded-full"
                  animate={{ scale: [1, 2, 1], opacity: [0, 0.5, 0], x: [-50, 50, -50], y: [-50, 50, -50] }}
                  transition={{ repeat: Infinity, duration: 5 + idx, ease: "linear" }}
                />

                <motion.p 
                  animate={{ scale: [1, 1.15, 1], textShadow: ["0px 0px 0px rgba(255,255,255,0)", "0px 0px 20px rgba(255,255,255,0.8)", "0px 0px 0px rgba(255,255,255,0)"] }} 
                  transition={{ repeat: Infinity, duration: 2, delay: idx * 0.4, ease: "easeInOut" }}
                  className={`text-5xl sm:text-6xl font-[1000] ${stat.color} mb-4 relative z-10 drop-shadow-lg`}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm sm:text-base font-black text-white/90 uppercase tracking-[0.25em] relative z-10 drop-shadow-md text-center">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>


      </main>

      {/* Feature Section: Interactive Testing */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-2 lg:order-1"
        >
          <img 
            src="/mcq_test.png" 
            alt="Interactive Testing" 
            className="w-full h-auto rounded-[2rem] sm:rounded-[3rem] shadow-2xl"
          />
        </motion.div>
        
        <div className="order-1 lg:order-2 text-center lg:text-left flex flex-col items-center lg:items-start">
          <span className="text-blue-600 font-black uppercase tracking-widest text-xs sm:text-sm mb-4 block">Testing Environment</span>
          <h2 className="text-3xl sm:text-5xl font-[1000] text-gray-900 dark:text-white leading-tight mb-6 sm:mb-8 text-center lg:text-left">Master your exams with <br /><span className="text-blue-600">Real-time Simulation</span></h2>
          <p className="text-gray-700 dark:text-gray-200 text-xl leading-relaxed mb-10 text-center lg:text-left font-medium">
            Our platform provides a high-fidelity testing environment that mimics competitive exam conditions. 
            Experience timed assessments with immediate feedback and detailed explanations for every answer.
          </p>
          <ul className="space-y-4 text-left">
            {[
              "Adaptive Difficulty Scaling",
              "Comprehensive Subject Coverage",
              "Anti-Cheat Proctored Environment",
              "Instant Result Generation"
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-bold">
                <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <CheckCircle className="w-4 h-4" />
                </div>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Feature Section: Progress Analytics */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
          <span className="text-indigo-600 font-black uppercase tracking-widest text-xs sm:text-sm mb-4 block">Data Driven Success</span>
          <h2 className="text-3xl sm:text-5xl font-[1000] text-gray-900 dark:text-white leading-tight mb-6 sm:mb-8 text-center lg:text-left">Visualize your growth with <br /><span className="text-indigo-600">Advanced Analytics</span></h2>
          <p className="text-gray-700 dark:text-gray-200 text-xl leading-relaxed mb-10 text-center lg:text-left font-medium">
            Don't just practice—improve. Our analytics dashboard breaks down your performance by subject, 
            topic, and difficulty level, helping you identify exactly where to focus your study time.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <Activity className="w-8 h-8 text-indigo-600 mb-4" />
              <h4 className="font-black text-gray-900 dark:text-white mb-2">Trend Analysis</h4>
              <p className="text-sm text-gray-400">Track your score improvements over time.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <Target className="w-8 h-8 text-blue-600 mb-4" />
              <h4 className="font-black text-gray-900 dark:text-white mb-2">Topic Mastery</h4>
              <p className="text-sm text-gray-400">Deep dive into specific subject clusters.</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <img 
            src="/analytics.png" 
            alt="Performance Analytics" 
            className="w-full h-auto rounded-[3rem] shadow-2xl"
          />
        </motion.div>
      </section>



      {/* NEW: Subject Grid Section */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-20 text-center">
        <span className="text-blue-600 font-black uppercase tracking-widest text-sm mb-4 block">Comprehensive Coverage</span>
        <h2 className="text-3xl sm:text-5xl font-[1000] text-gray-900 dark:text-white mb-10 sm:mb-16 px-4">Master Every Subject.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto px-4">
          {[
            { name: "Mathematics", icon: Rocket, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-900/20" },
            { name: "English", icon: BookOpen, color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-900/20" }
          ].map((subj, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`${subj.bg} p-12 rounded-[3rem] flex flex-col items-center justify-center border border-transparent hover:border-blue-500/20 transition-all cursor-pointer`}
            >
              <subj.icon className={`w-12 h-12 ${subj.color} mb-6`} />
              <span className="font-black text-2xl text-gray-900 dark:text-white">{subj.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEW: Course Overview Section (As requested) */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-16 bg-gray-50/50 dark:bg-blue-900/10 rounded-[2rem] sm:rounded-[4rem] mb-16 border border-gray-100 dark:border-blue-900/20">
        <div className="flex flex-col md:flex-row justify-between items-center sm:items-end mb-16 gap-8 px-4 sm:px-8">
           <div className="max-w-xl text-center md:text-left">
              <span className="text-blue-600 font-black uppercase tracking-widest text-xs sm:text-sm mb-4 block">Our Curriculum</span>
              <h2 className="text-3xl sm:text-5xl font-[1000] text-gray-900 dark:text-white leading-tight">Expertly curated <br /> course modules.</h2>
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

      {/* NEW: FAQ Section */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-blue-600 font-black uppercase tracking-widest text-sm mb-4 block">Questions?</span>
          <h2 className="text-5xl font-[1000] text-gray-900 dark:text-white mb-4">Frequently Asked.</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {[
            { q: "Is SchoolAcademy suitable for all exam types?", a: "Yes! Our platform is designed to handle everything from standard high school tests to advanced competitive entrance exams." },
            { q: "How does the AI feedback work?", a: "Our AI engine analyzes your response patterns and mistake types to provide a personalized learning path that focuses on your weak areas." },
            { q: "Can I track my history across devices?", a: "Absolutely. Your student profile and detailed performance history are synced instantly across all your devices." }
          ].map((faq, i) => (
            <div 
              key={i} 
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              className={`bg-white dark:bg-gray-900 p-8 rounded-[2rem] border transition-all cursor-pointer ${
                activeFaq === i ? 'border-blue-500 shadow-xl shadow-blue-500/10' : 'border-gray-100 dark:border-gray-800'
              }`}
            >
              <div className="flex justify-between items-center gap-4">
                <h4 className="text-xl font-black text-gray-900 dark:text-white">{faq.q}</h4>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  activeFaq === i ? 'bg-blue-600 text-white rotate-90' : 'bg-gray-50 dark:bg-gray-800 text-gray-400'
                }`}>
                  {activeFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </div>
              <AnimatePresence>
                {activeFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium transition-colors">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
};

export default Home;
