import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TestProvider } from './context/TestContext';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import CourseList from './pages/CourseList';
import Test from './pages/Test';
import Result from './pages/Result';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const AppContent = () => {
  const location = useLocation();
  const isTestPage = location.pathname === '/test';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {!isTestPage && <Navbar />}
      <main className="flex-grow flex flex-col pt-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/courses" element={<ProtectedRoute><CourseList /></ProtectedRoute>} />
          <Route path="/test" element={<ProtectedRoute><Test /></ProtectedRoute>} />
          <Route path="/result" element={<ProtectedRoute><Result /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="py-12 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 shadow-sm rounded-2xl p-6 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
              <span className="font-black text-xl text-gray-900 dark:text-white uppercase tracking-tighter">SchoolAcademy<span className="text-blue-600">.</span></span>
              <p className="text-gray-500 dark:text-gray-400 font-medium">The elite simulator for competitive benchmarks and precise academic analysis.</p>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-4">
              <span className="font-black text-gray-900 dark:text-white uppercase tracking-widest text-xs">Contact Details</span>
              <div className="flex flex-col gap-2 font-medium text-center md:text-left text-gray-600 dark:text-gray-400">
                <span>Email: support@schoolacademy.com</span>
                <span>Phone: +91 98765 43210</span>
                <span>Working Hours: 24/7 Support</span>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-start gap-4">
              <span className="font-black text-gray-900 dark:text-white uppercase tracking-widest text-xs">Our Location</span>
              <div className="flex flex-col gap-2 font-medium text-center md:text-left text-gray-600 dark:text-gray-400">
                <span>SchoolAcademy HQ</span>
                <span>123 Knowledge Avenue, Tech Park</span>
                <span>Innovation City, TN - 600001</span>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-gray-400">
            <p className="text-center md:text-left">© 2026 SchoolAcademy. All rights reserved.</p>
            <div className="flex gap-6">
               <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
               <a href="#" className="hover:text-blue-600 transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <TestProvider>
          <AppContent />
        </TestProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
