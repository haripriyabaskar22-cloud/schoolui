import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Book, Clock, ChevronRight } from 'lucide-react';
import { mockCourses } from '../data/mock';
import { useTest } from '../context/TestContext';

const CourseList = () => {
  const navigate = useNavigate();
  const { startTest } = useTest();

  const handleStart = (course) => {
    startTest(course);
    navigate('/test');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-grow">
      <div className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">Available Courses</h1>
        <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
          Select a subject to test your knowledge and track your progress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mockCourses.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl ${
                course.subject === 'Maths' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400' : 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400'
              }`}>
                <Book className="w-8 h-8" />
              </div>
              <div className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 px-3 py-1 bg-gray-50 dark:bg-gray-800 rounded-full">
                <Clock className="w-4 h-4" />
                {course.duration} mins
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">{course.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-8 flex-grow">
              {course.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100 dark:border-gray-800">
              <span className="text-sm font-black text-gray-400 uppercase tracking-widest">
                {course.questionCount} Questions
              </span>
              <button
                onClick={() => handleStart(course)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-8 py-4 rounded-2xl font-black hover:gap-3 transition-all group shadow-xl shadow-gray-900/10 dark:shadow-white/5"
              >
                Start Test
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
