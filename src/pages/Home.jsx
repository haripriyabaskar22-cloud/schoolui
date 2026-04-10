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
      <div className="absolute top-0 left-0 w-full h-[600px] sm:h-[1000px] pointer-events-none">
        <img src="/student_bg.png" alt="Students Background" className="absolute inset-0 w-full h-full object-cover object-top opacity-60 dark:opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/40 to-white dark:from-gray-950/10 dark:via-gray-950/40 dark:to-gray-950"></div>
      </div>
      
      {/* Premium Blobs */}
      <div className="absolute top-40 -left-64 w-[700px] h-[700px] bg-blue-500/10 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 dark:opacity-5 animate-blob"></div>
      <div className="absolute bottom-40 -right-64 w-[700px] h-[700px] bg-purple-500/10 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 dark:opacity-5 animate-blob animation-delay-4000"></div>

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

          {/* Stats Bar to Fill the Gap */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-gray-100 dark:border-gray-800 pt-12">
            <div>
              <p className="text-4xl font-black text-blue-600">10,000+</p>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Active Students</p>
            </div>
            <div>
              <p className="text-4xl font-black text-indigo-600">98%</p>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Success Rate</p>
            </div>
            <div>
              <p className="text-4xl font-black text-purple-600">24/7</p>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">Expert Support</p>
            </div>
          </div>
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

      {/* NEW: AI Learning Section */}
      <section className="z-10 w-full max-w-7xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center gap-16">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="flex-grow z-10">
            <span className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
              <Zap className="w-4 h-4 text-yellow-300" />
              Next-Gen Learning
            </span>
            <h2 className="text-4xl md:text-6xl font-[1000] mb-8 leading-[1.1]">AI-Powered Insights <br /> For Every Student.</h2>
            <p className="text-blue-100 text-xl md:text-2xl mb-12 max-w-2xl leading-relaxed">
              Our advanced AI algorithms analyze your mistakes in real-time to generate custom practice paths that guarantee score improvement.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              <div className="flex items-center gap-3 bg-white/10 px-6 py-4 rounded-3xl backdrop-blur-sm border border-white/10">
                <Brain className="w-6 h-6 text-white" />
                <span className="font-bold">Neural Evaluation</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 px-6 py-4 rounded-3xl backdrop-blur-sm border border-white/10">
                <Target className="w-6 h-6 text-white" />
                <span className="font-bold">Precision Mapping</span>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="w-full max-w-md z-10"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[3rem] p-8 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600">
                  <Brain className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h4 className="font-black text-lg">AI Tutor Feedback</h4>
                  <p className="text-xs text-blue-200 uppercase font-bold">Analysis Complete</p>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { label: "Critical Weakness", value: "Complex Algebra", color: "bg-red-400" },
                  { label: "Strength Area", value: "Logical Reasoning", color: "bg-green-400" },
                  { label: "Improvement Plan", value: "Ready to Download", color: "bg-blue-400" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-blue-100 font-medium">{item.label}</span>
                      <span className="text-white font-black">{item.value}</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} w-3/4 animate-pulse`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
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
