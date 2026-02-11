import React, { useEffect, useState } from 'react';
import { LogOut, User, Building, LayoutDashboard, Clock, FileText } from 'lucide-react';
import { authService } from '../services/authService';
import { User as UserType } from '../types';

const ClientDashboard: React.FC = () => {
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'client') {
      window.location.hash = '/login';
      return;
    }
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    authService.logout();
    window.location.hash = '/login';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pt-24 pb-12 transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Client Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome back, {user.name}</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
          >
            <LogOut size={20} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-slate-700">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/50 rounded-full flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold text-2xl">
                   {user.name.charAt(0)}
                </div>
                <div>
                   <h3 className="font-bold text-lg text-gray-900 dark:text-white">{user.name}</h3>
                   <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                      <Building size={14} /> {user.company}
                   </div>
                </div>
             </div>
             
             <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
                   <span className="text-sm text-gray-600 dark:text-gray-300">Status</span>
                   <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold rounded uppercase">
                      {user.status}
                   </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
                   <span className="text-sm text-gray-600 dark:text-gray-300">Email</span>
                   <span className="text-sm font-medium text-gray-900 dark:text-white">{user.email}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-slate-700/50 rounded-lg">
                   <span className="text-sm text-gray-600 dark:text-gray-300">Member Since</span>
                   <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(user.createdAt).toLocaleDateString()}
                   </span>
                </div>
             </div>
          </div>

          {/* Project Status Demo */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-slate-700">
             <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <LayoutDashboard className="text-brand-600 dark:text-brand-400" size={24} /> 
                Active Projects
             </h3>
             
             {/* Mock Project List */}
             <div className="space-y-4">
                <div className="border border-gray-200 dark:border-slate-700 rounded-xl p-4 hover:border-brand-500 dark:hover:border-brand-500 transition-colors cursor-pointer">
                   <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800 dark:text-gray-200">Corporate Website Redesign</h4>
                      <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs px-2 py-1 rounded">In Progress</span>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden mb-3">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '65%' }}></div>
                   </div>
                   <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1"><Clock size={12} /> Updated 2 days ago</div>
                      <div className="flex items-center gap-1"><FileText size={12} /> 12 Tasks Pending</div>
                   </div>
                </div>

                <div className="border border-gray-200 dark:border-slate-700 rounded-xl p-4 hover:border-brand-500 dark:hover:border-brand-500 transition-colors cursor-pointer">
                   <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800 dark:text-gray-200">SEO Optimization Campaign</h4>
                      <span className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 text-xs px-2 py-1 rounded">Planning</span>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden mb-3">
                      <div className="bg-purple-500 h-full rounded-full" style={{ width: '20%' }}></div>
                   </div>
                   <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1"><Clock size={12} /> Started yesterday</div>
                      <div className="flex items-center gap-1"><FileText size={12} /> Proposal Review</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;