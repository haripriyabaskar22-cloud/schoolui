import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, School, ShieldCheck, MapPin, Save, X, Edit2 } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    schoolName: user?.schoolName || user?.schoolId || ''
  });

  if (!user) return null;

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      phone: user.phone,
      location: user.location,
      schoolName: user.schoolName || user.schoolId
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-grow">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700"
      >
        {/* Profile Header */}
        <div className="h-48 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center px-12 relative">
          <div className="absolute -bottom-16 left-12">
            <div className="w-32 h-32 bg-white dark:bg-gray-900 rounded-3xl p-2 shadow-2xl">
              <div className="w-full h-full bg-blue-100 dark:bg-blue-900/40 rounded-2xl flex items-center justify-center">
                <User className="w-16 h-16 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-24 pb-12 px-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="flex-grow w-full">
              <div className="flex items-center gap-3 mb-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="text-4xl font-extrabold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  />
                ) : (
                  <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">{user.name}</h1>
                )}
                <span className="bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  {user.status}
                </span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium text-lg mb-8 uppercase tracking-widest">{user.role}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-blue-600 transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Email Address</p>
                      <p className="text-gray-700 dark:text-gray-200 font-semibold">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-blue-600 transition-colors">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Phone Number</p>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold px-2 py-1 rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-700 dark:text-gray-200 font-semibold">{user.phone || 'Not set'}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-blue-600 transition-colors">
                      <School className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">School Name</p>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.schoolName}
                          onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                          className="w-full bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold px-2 py-1 rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-700 dark:text-gray-200 font-semibold">{user.schoolName || user.schoolId}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-blue-600 transition-colors">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Location</p>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold px-2 py-1 rounded-lg outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      ) : (
                        <p className="text-gray-700 dark:text-gray-200 font-semibold">{user.location || 'Not set'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-auto flex flex-col gap-3">
              {isEditing ? (
                <>
                  <button 
                    onClick={handleSave}
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl active:scale-95"
                  >
                    <Save className="w-5 h-5" />
                    Save Changes
                  </button>
                  <button 
                    onClick={handleCancel}
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all active:scale-95"
                  >
                    <X className="w-5 h-5" />
                    Cancel
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl"
                >
                  <Edit2 className="w-5 h-5" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
