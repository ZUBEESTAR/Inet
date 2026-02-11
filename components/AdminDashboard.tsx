
import React, { useEffect, useState } from 'react';
import { 
  LogOut, 
  CheckCircle, 
  XCircle, 
  Users, 
  Shield, 
  Settings, 
  Palette, 
  LayoutGrid, 
  Save, 
  RefreshCw, 
  SlidersHorizontal, 
  UserPlus, 
  Edit2, 
  Trash2, 
  X,
  AlertTriangle,
  Mail,
  Building,
  Lock,
  Phone,
  User as UserIcon
} from 'lucide-react';
import { authService } from '../services/authService';
import { configService } from '../services/configService';
import { User, AppConfig, ThemeColor } from '../types';
import { SERVICES } from '../constants';

const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'users' | 'settings'>('users');
  const [filter, setFilter] = useState<'all' | 'pending' | 'active'>('all');
  const [config, setConfig] = useState<AppConfig>(configService.getConfig());
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Modal State
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userFormData, setUserFormData] = useState({
    name: '',
    username: '',
    email: '',
    mobile: '',
    company: '',
    password: '',
    role: 'client' as 'client' | 'admin',
    status: 'active' as 'active' | 'pending' | 'rejected'
  });
  const [modalError, setModalError] = useState('');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user || user.role !== 'admin') {
      window.location.hash = '/login';
      return;
    }
    setCurrentUser(user);
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await authService.getUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load users:", err);
      setUsers([]);
    }
  };

  const handleStatusChange = async (userId: string, status: 'active' | 'rejected') => {
    await authService.updateUserStatus(userId, status);
    loadUsers();
  };

  const handleLogout = () => {
    authService.logout();
    window.location.hash = '/login';
  };

  const handleConfigChange = (newConfig: Partial<AppConfig>) => {
    const updated = { ...config, ...newConfig };
    setConfig(updated);
    setSaveStatus('idle');
  };

  const saveConfig = () => {
    setSaveStatus('saving');
    configService.updateConfig(config);
    setTimeout(() => setSaveStatus('saved'), 600);
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const toggleTool = (key: keyof AppConfig['activeTools']) => {
    handleConfigChange({
      activeTools: {
        ...config.activeTools,
        [key]: !config.activeTools[key]
      }
    });
  };

  const toggleService = (id: string) => {
    handleConfigChange({
      activeServices: {
        ...config.activeServices,
        [id]: !config.activeServices[id]
      }
    });
  };

  // User Management Handlers
  const openCreateModal = () => {
    setEditingUser(null);
    setUserFormData({
      name: '',
      username: '',
      email: '',
      mobile: '',
      company: '',
      password: '',
      role: 'client',
      status: 'active'
    });
    setModalError('');
    setIsUserModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setUserFormData({
      name: user.name,
      username: user.username,
      email: user.email,
      mobile: user.mobile || '',
      company: user.company,
      password: user.password || '',
      role: user.role,
      status: user.status
    });
    setModalError('');
    setIsUserModalOpen(true);
  };

  const handleDeleteUser = async (userId: string) => {
    if (userId === currentUser?.id) {
      alert("You cannot delete your own admin account.");
      return;
    }
    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      await authService.deleteUser(userId);
      loadUsers();
    }
  };

  const handleUserFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError('');

    if (editingUser) {
      await authService.updateUser(editingUser.id, userFormData);
      setIsUserModalOpen(false);
      loadUsers();
    } else {
      const result = await authService.createUser(userFormData);
      if (result.success) {
        setIsUserModalOpen(false);
        loadUsers();
      } else {
        setModalError(result.message);
      }
    }
  };

  const filteredUsers = Array.isArray(users) ? users.filter(u => {
    if (filter === 'all') return true;
    return u.status === filter;
  }) : [];

  const themeColors: { id: ThemeColor; label: string; color: string; ring: string }[] = [
    { id: 'indigo', label: 'Indigo', color: 'bg-indigo-600', ring: 'ring-indigo-600' },
    { id: 'blue', label: 'Blue', color: 'bg-blue-600', ring: 'ring-blue-600' },
    { id: 'purple', label: 'Purple', color: 'bg-purple-600', ring: 'ring-purple-600' },
    { id: 'emerald', label: 'Emerald', color: 'bg-emerald-600', ring: 'ring-emerald-600' },
    { id: 'rose', label: 'Rose', color: 'bg-rose-600', ring: 'ring-rose-600' },
    { id: 'amber', label: 'Amber', color: 'bg-amber-600', ring: 'ring-amber-600' },
  ];

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-28 pb-12 transition-colors">
      <div className="container mx-auto px-6">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <div className="p-2 bg-brand-600 rounded-lg text-white shadow-lg shadow-brand-500/30">
                  <Shield size={24} />
               </div>
               <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Admin Console</h1>
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">System Configuration & User Management</p>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:block text-right">
                <p className="text-sm font-bold text-gray-900 dark:text-white">{currentUser.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser.email}</p>
             </div>
             <button 
               onClick={handleLogout}
               className="flex items-center gap-2 bg-white dark:bg-slate-800 text-red-600 hover:text-red-700 border border-gray-200 dark:border-slate-700 px-4 py-2.5 rounded-xl font-semibold shadow-sm hover:shadow transition-all"
             >
               <LogOut size={18} /> <span className="hidden sm:inline">Sign Out</span>
             </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 bg-white dark:bg-slate-800 p-1.5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 w-full max-w-md">
           <button 
             onClick={() => setActiveTab('users')}
             className={`flex-1 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                activeTab === 'users' 
                ? 'bg-brand-600 text-white shadow-md' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
             }`}
           >
              <Users size={18} /> User Management
           </button>
           <button 
             onClick={() => setActiveTab('settings')}
             className={`flex-1 px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                activeTab === 'settings' 
                ? 'bg-brand-600 text-white shadow-md' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
             }`}
           >
              <Settings size={18} /> App Configuration
           </button>
        </div>

        {activeTab === 'users' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-200 dark:border-slate-700 overflow-hidden animate-fade-in-up">
             {/* Filters and Search */}
             <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50 dark:bg-slate-800/50">
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200 font-bold">
                      <Users size={20} className="text-brand-500" /> Client Database
                   </div>
                   <button 
                    onClick={openCreateModal}
                    className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md transition-all"
                   >
                     <UserPlus size={16} /> Add User
                   </button>
                </div>
                <div className="flex bg-white dark:bg-slate-700 p-1 rounded-xl shadow-sm border border-gray-200 dark:border-slate-600">
                   {['all', 'pending', 'active'].map((f) => (
                      <button 
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                           filter === f 
                           ? 'bg-gray-100 dark:bg-slate-600 text-gray-900 dark:text-white shadow-sm' 
                           : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                        }`}
                      >
                         {f}
                      </button>
                   ))}
                </div>
             </div>

             {/* Table */}
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-gray-50 dark:bg-slate-700/30 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      <tr>
                         <th className="px-8 py-5">User & Company</th>
                         <th className="px-8 py-5">Contact Details</th>
                         <th className="px-8 py-5">Role & Status</th>
                         <th className="px-8 py-5 text-right">Actions</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                      {filteredUsers.length === 0 ? (
                         <tr>
                            <td colSpan={4} className="px-8 py-12 text-center text-gray-500 dark:text-gray-400">
                               <div className="flex flex-col items-center gap-2">
                                  <Users size={48} className="text-gray-300 dark:text-slate-600" />
                                  <p>No clients found matching current filter.</p>
                               </div>
                            </td>
                         </tr>
                      ) : (
                         filteredUsers.map((client) => (
                            <tr key={client.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-colors group">
                               <td className="px-8 py-5">
                                  <div className="font-bold text-gray-900 dark:text-white text-base">{client.name}</div>
                                  <div className="flex items-center gap-2 text-xs text-brand-600 dark:text-brand-400 font-bold uppercase tracking-widest mt-0.5">
                                    <span>{client.company}</span>
                                    <span className="text-gray-300">|</span>
                                    <span className="text-gray-500 lowercase">@{client.username}</span>
                                  </div>
                               </td>
                               <td className="px-8 py-5">
                                  <div className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-200">
                                    <Mail size={14} className="text-gray-400" /> {client.email}
                                  </div>
                                  <div className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-200 mt-1">
                                    <Phone size={14} className="text-gray-400" /> {client.mobile || 'No mobile'}
                                  </div>
                                  <div className="text-[10px] text-gray-400 font-mono mt-1.5">Joined: {new Date(client.createdAt).toLocaleDateString()}</div>
                               </td>
                               <td className="px-8 py-5">
                                  <div className="flex flex-col gap-1.5 items-start">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${client.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                                       {client.role}
                                    </span>
                                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                       client.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                       client.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                       'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                    }`}>
                                       {client.status}
                                    </span>
                                  </div>
                               </td>
                               <td className="px-8 py-5 text-right">
                                  <div className="flex justify-end gap-2">
                                     {client.status === 'pending' && (
                                        <button 
                                           onClick={() => handleStatusChange(client.id, 'active')}
                                           className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                                           title="Approve User"
                                        >
                                           <CheckCircle size={18} />
                                        </button>
                                     )}
                                     <button 
                                        onClick={() => openEditModal(client)}
                                        className="p-2 text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 rounded-lg transition-colors"
                                        title="Edit User"
                                     >
                                        <Edit2 size={18} />
                                     </button>
                                     <button 
                                        onClick={() => handleDeleteUser(client.id)}
                                        className={`p-2 rounded-lg transition-colors ${client.id === currentUser.id ? 'text-gray-300 cursor-not-allowed' : 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20'}`}
                                        title="Delete User"
                                        disabled={client.id === currentUser.id}
                                     >
                                        <Trash2 size={18} />
                                     </button>
                                  </div>
                               </td>
                            </tr>
                         ))
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        )}

        {/* User Form Modal */}
        {isUserModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
             <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up border border-gray-200 dark:border-slate-700">
                <div className="bg-brand-600 p-6 flex justify-between items-center text-white">
                   <h3 className="text-xl font-bold flex items-center gap-2">
                      {editingUser ? <Edit2 size={20} /> : <UserPlus size={20} />}
                      {editingUser ? 'Edit User' : 'Create New User'}
                   </h3>
                   <button onClick={() => setIsUserModalOpen(false)} className="text-white/80 hover:text-white transition-colors">
                      <X size={24} />
                   </button>
                </div>
                
                <form onSubmit={handleUserFormSubmit} className="p-8 space-y-5">
                   {modalError && (
                     <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 rounded-xl text-red-700 dark:text-red-400 text-sm flex items-center gap-2">
                        <AlertTriangle size={16} /> {modalError}
                     </div>
                   )}

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                         <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                           <UserIcon size={12} /> Full Name
                         </label>
                         <input 
                           type="text" 
                           required
                           value={userFormData.name}
                           onChange={(e) => setUserFormData({...userFormData, name: e.target.value})}
                           className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all dark:text-white"
                           placeholder="John Doe"
                         />
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                           <UserIcon size={12} /> Username
                         </label>
                         <input 
                           type="text" 
                           required
                           value={userFormData.username}
                           onChange={(e) => setUserFormData({...userFormData, username: e.target.value})}
                           className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all dark:text-white"
                           placeholder="johndoe"
                         />
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                         <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                           <Mail size={12} /> Email Address
                         </label>
                         <input 
                           type="email" 
                           required
                           value={userFormData.email}
                           onChange={(e) => setUserFormData({...userFormData, email: e.target.value})}
                           className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all dark:text-white"
                           placeholder="john@example.com"
                         />
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                           <Phone size={12} /> Mobile Number
                         </label>
                         <input 
                           type="tel" 
                           required
                           value={userFormData.mobile}
                           onChange={(e) => setUserFormData({...userFormData, mobile: e.target.value})}
                           className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all dark:text-white"
                           placeholder="+91 00000 00000"
                         />
                      </div>
                   </div>

                   <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                        <Building size={12} /> Company
                      </label>
                      <input 
                        type="text" 
                        required
                        value={userFormData.company}
                        onChange={(e) => setUserFormData({...userFormData, company: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all dark:text-white"
                        placeholder="Company Inc."
                      />
                   </div>

                   <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                        <Lock size={12} /> Password
                      </label>
                      <input 
                        type="password" 
                        required={!editingUser}
                        value={userFormData.password}
                        onChange={(e) => setUserFormData({...userFormData, password: e.target.value})}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all dark:text-white"
                        placeholder={editingUser ? "Leave blank to keep current" : "Minimum 6 chars"}
                      />
                   </div>

                   <div className="grid grid-cols-2 gap-5 pt-2">
                      <div className="space-y-1.5">
                         <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Access Role</label>
                         <select 
                           value={userFormData.role}
                           onChange={(e) => setUserFormData({...userFormData, role: e.target.value as any})}
                           className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none appearance-none dark:text-white"
                         >
                            <option value="client">Client User</option>
                            <option value="admin">Administrator</option>
                         </select>
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</label>
                         <select 
                           value={userFormData.status}
                           onChange={(e) => setUserFormData({...userFormData, status: e.target.value as any})}
                           className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none appearance-none dark:text-white"
                         >
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Suspended</option>
                         </select>
                      </div>
                   </div>

                   <div className="flex gap-4 pt-4">
                      <button 
                        type="button"
                        onClick={() => setIsUserModalOpen(false)}
                        className="flex-1 px-6 py-3 rounded-2xl bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 font-bold hover:bg-gray-200 transition-colors"
                      >
                         Cancel
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 px-6 py-3 rounded-2xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-2"
                      >
                         {editingUser ? 'Update User' : 'Create User'}
                      </button>
                   </div>
                </form>
             </div>
          </div>
        )}

        {/* ... Rest of the settings tab remains the same ... */}
        {activeTab === 'settings' && (
           <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 animate-fade-in-up">
              
              {/* Theme Settings */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-200 dark:border-slate-700 p-8">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <Palette size={22} className="text-brand-500" /> Brand Theme
                 </h2>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Select the primary color scheme for the entire application interface.</p>
                 
                 <div className="grid grid-cols-2 gap-4">
                    {themeColors.map(theme => (
                       <button
                          key={theme.id}
                          onClick={() => handleConfigChange({ theme: theme.id })}
                          className={`relative p-4 rounded-2xl border transition-all flex items-center gap-3 group ${
                             config.theme === theme.id 
                             ? `border-transparent bg-gray-50 dark:bg-slate-700/50 ring-2 ${theme.ring}` 
                             : 'border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600'
                          }`}
                       >
                          <div className={`w-10 h-10 rounded-full ${theme.color} shadow-md flex items-center justify-center text-white transition-transform group-hover:scale-110`}>
                             {config.theme === theme.id && <CheckCircle size={18} />}
                          </div>
                          <span className={`font-semibold ${config.theme === theme.id ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                             {theme.label}
                          </span>
                       </button>
                    ))}
                 </div>
              </div>

              {/* Tools Management */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-200 dark:border-slate-700 p-8">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <LayoutGrid size={22} className="text-brand-500" /> Tool Modules
                 </h2>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enable or disable specific toolsets available to clients.</p>
                 
                 <div className="space-y-2">
                    {Object.entries({
                       seo: { label: 'SEO Suite', desc: 'Domain analysis & Keywords' },
                       analytics: { label: 'Data Analytics', desc: 'Insight dashboard' },
                       security: { label: 'Cyber Security', desc: 'Phishing & Code Audit' },
                       image: { label: 'Vision Studio', desc: 'Image Gen & Analysis' },
                       prompts: { label: 'Prompt Lab', desc: 'Engineering & Instructions' },
                       video: { label: 'Video Studio', desc: 'Creation & Scripts' }
                    }).map(([key, info]) => {
                       const isActive = config.activeTools[key as keyof AppConfig['activeTools']];
                       return (
                          <div key={key} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                             isActive ? 'bg-brand-50/50 dark:bg-slate-700/30 border-brand-200 dark:border-slate-600' : 'bg-white dark:bg-slate-800 border-gray-100 dark:border-slate-700'
                          }`}>
                             <div>
                                <h4 className={`font-bold ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>{info.label}</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-500">{info.desc}</p>
                             </div>
                             <button 
                                onClick={() => toggleTool(key as keyof AppConfig['activeTools'])}
                                className={`relative w-12 h-7 rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-500 ${isActive ? 'bg-brand-600' : 'bg-gray-300 dark:bg-slate-600'}`}
                             >
                                <span className={`block w-5 h-5 rounded-full bg-white shadow transform transition-transform duration-200 ease-in-out ${isActive ? 'translate-x-6' : 'translate-x-1'}`} />
                             </button>
                          </div>
                       );
                    })}
                 </div>
              </div>

              {/* Service List Control */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-200 dark:border-slate-700 p-8 xl:col-span-1">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <SlidersHorizontal size={22} className="text-brand-500" /> Public Services
                 </h2>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage visibility of services displayed on the homepage.</p>
                 
                 <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {SERVICES.map(service => {
                       const isActive = config.activeServices[service.id];
                       return (
                          <button 
                             key={service.id}
                             onClick={() => toggleService(service.id)}
                             className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                                isActive
                                ? 'bg-white dark:bg-slate-700/50 border-brand-200 dark:border-slate-600 shadow-sm'
                                : 'bg-gray-50 dark:bg-slate-800 border-transparent opacity-60 hover:opacity-100'
                             }`}
                          >
                             <span className={`text-sm font-semibold ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                                {service.title}
                             </span>
                             {isActive 
                                ? <CheckCircle size={18} className="text-green-500" /> 
                                : <div className="w-4 h-4 rounded-full border-2 border-gray-300 dark:border-slate-500"></div>
                             }
                          </button>
                       );
                    })}
                 </div>
              </div>

              {/* Floating Save Action */}
              <div className="fixed bottom-8 right-8 z-40">
                 <button
                    onClick={saveConfig}
                    disabled={saveStatus !== 'idle'}
                    className={`flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white shadow-2xl transition-all transform hover:scale-105 active:scale-95 ${
                       saveStatus === 'saved' ? 'bg-green-600' : 'bg-gray-900 dark:bg-brand-600 hover:bg-gray-800 dark:hover:bg-brand-500'
                    }`}
                 >
                    {saveStatus === 'saving' && <RefreshCw className="animate-spin" size={20} />}
                    {saveStatus === 'saved' && <CheckCircle size={20} />}
                    {saveStatus === 'idle' && <Save size={20} />}
                    <span className="text-lg">{saveStatus === 'idle' ? 'Save Changes' : saveStatus === 'saving' ? 'Applying...' : 'Saved!'}</span>
                 </button>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
