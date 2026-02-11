
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Zap, ChevronDown, PieChart, ShieldCheck, Sun, Moon, Image, LogIn, MessageSquarePlus, Film, LogOut, User as UserIcon, LayoutDashboard } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { authService } from '../services/authService';
import { configService } from '../services/configService';
import { AppConfig, User } from '../types';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(authService.getCurrentUser());
  const [config, setConfig] = useState<AppConfig>(configService.getConfig());
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const [pathname, setPathname] = useState(() => {
    try {
      return window.location.hash.replace('#', '') || '/';
    } catch {
      return '/';
    }
  });
  
  const [theme, setTheme] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem('theme') || 'light';
      }
    } catch (e) {
      // Ignore access errors
    }
    return 'light';
  });

  const isHomePage = pathname === '/' || pathname === '';

  // Safe navigation helper
  const navigate = (path: string) => {
    try {
      window.location.hash = path;
    } catch (e) {
      console.error("Navigation failed", e);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Listen for config changes
    const handleConfigUpdate = () => {
       setConfig(configService.getConfig());
    };
    window.addEventListener('configChange', handleConfigUpdate);

    // Listen for hash changes
    const handleHashChange = () => {
      try {
        setPathname(window.location.hash.replace('#', '') || '/');
        setUser(authService.getCurrentUser());
      } catch {
        setPathname('/');
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    // Handle clicking outside user menu
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
       window.removeEventListener('scroll', handleScroll);
       window.removeEventListener('configChange', handleConfigUpdate);
       window.removeEventListener('hashchange', handleHashChange);
       document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Ignore
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setIsUserMenuOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  // Handle anchor links (e.g., #services)
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (isHomePage) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Handle route links (e.g., /seo-tools)
  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled || !isHomePage 
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-gray-200 dark:border-slate-800 py-3' 
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#/" onClick={(e) => handleRouteClick(e, '/')} className="flex items-center gap-3 group relative z-50">
          <div className="w-10 h-10 relative flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
             <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="logoGradientHeader" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--brand-400)" />
                        <stop offset="100%" stopColor="var(--brand-500)" />
                    </linearGradient>
                </defs>
                <path d="M20 65 Q 50 100 90 55" stroke={isScrolled || !isHomePage ? "var(--brand-950)" : "#ffffff"} strokeWidth="5" strokeLinecap="round" fill="none" className="dark:stroke-white transition-colors" />
                <path d="M15 55 Q 50 15 90 45" stroke="var(--brand-500)" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.9" />
                <circle cx="50" cy="25" r="10" fill="url(#logoGradientHeader)" />
                <path d="M42 45 H58 V80 C58 85 55 88 50 88 C45 88 42 85 42 80 V45 Z" fill="url(#logoGradientHeader)" />
             </svg>
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-extrabold tracking-tight leading-none transition-colors ${isScrolled || !isHomePage ? 'text-gray-900 dark:text-white' : 'text-white'}`}>
              Inet<span className="text-brand-500">Solutions</span>
            </span>
            <div className={`hidden sm:flex items-center gap-2 text-[0.6rem] font-bold tracking-widest uppercase mt-1 transition-colors ${isScrolled || !isHomePage ? 'text-gray-500 dark:text-gray-400' : 'text-gray-300'}`}>
                <span className="h-[1px] w-3 bg-current opacity-50"></span>
                <span>Web Development Experts</span>
                <span className="h-[1px] w-3 bg-current opacity-50"></span>
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => (
            link.name === 'Services' ? (
              <div key={link.name} className="relative group px-3 py-2">
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className={`text-sm font-medium transition-colors hover:text-brand-500 flex items-center gap-1 cursor-pointer ${
                    isScrolled || !isHomePage ? 'text-gray-700 dark:text-gray-200' : 'text-gray-100'
                  }`}
                >
                  {link.name}
                  <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                </a>
                
                {/* Dropdown Menu */}
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-100 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top translate-y-2 group-hover:translate-y-0 p-2">
                  {config.activeTools.seo && (
                      <a 
                      href="#/seo-tools" 
                      onClick={(e) => handleRouteClick(e, '/seo-tools')}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg group/item cursor-pointer"
                    >
                      <div className="bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400 p-2 rounded-lg group-hover/item:scale-110 transition-transform">
                        <Zap size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">SEO Tools</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Analyze & Optimize</span>
                      </div>
                    </a>
                  )}
                  {config.activeTools.analytics && (
                      <a 
                      href="#/data-analytics" 
                      onClick={(e) => handleRouteClick(e, '/data-analytics')}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg group/item cursor-pointer"
                    >
                      <div className="bg-accent-100 dark:bg-accent-900/50 text-accent-600 dark:text-accent-400 p-2 rounded-lg group-hover/item:scale-110 transition-transform">
                        <PieChart size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">Data Analytics</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">AI Data Insights</span>
                      </div>
                    </a>
                  )}
                  {config.activeTools.security && (
                      <a 
                      href="#/cyber-security" 
                      onClick={(e) => handleRouteClick(e, '/cyber-security')}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg group/item cursor-pointer"
                    >
                      <div className="bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 p-2 rounded-lg group-hover/item:scale-110 transition-transform">
                        <ShieldCheck size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">Cybersecurity</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Code Audit & Risk</span>
                      </div>
                    </a>
                  )}
                  {config.activeTools.image && (
                      <a 
                      href="#/image-tools" 
                      onClick={(e) => handleRouteClick(e, '/image-tools')}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg group/item cursor-pointer"
                    >
                      <div className="bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 p-2 rounded-lg group-hover/item:scale-110 transition-transform">
                        <Image size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">Image Tools</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Generate & Analyze</span>
                      </div>
                    </a>
                  )}
                  {config.activeTools.prompts && (
                      <a 
                      href="#/prompt-tools" 
                      onClick={(e) => handleRouteClick(e, '/prompt-tools')}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg group/item cursor-pointer"
                    >
                      <div className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 p-2 rounded-lg group-hover/item:scale-110 transition-transform">
                        <MessageSquarePlus size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">Prompts</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Engineering & Optimizing</span>
                      </div>
                    </a>
                  )}
                  {config.activeTools.video && (
                      <a 
                      href="#/video-tools" 
                      onClick={(e) => handleRouteClick(e, '/video-tools')}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors rounded-lg group/item cursor-pointer"
                    >
                      <div className="bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 p-2 rounded-lg group-hover/item:scale-110 transition-transform">
                        <Film size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">Video Tools</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Creation & Scripts</span>
                      </div>
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className={`text-sm font-medium px-4 py-2 rounded-full transition-all hover:bg-white/10 cursor-pointer ${
                  isScrolled || !isHomePage ? 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800' : 'text-gray-100'
                }`}
              >
                {link.name}
              </a>
            )
          ))}

          {/* Divider */}
          <div className={`h-6 w-px mx-2 ${isScrolled || !isHomePage ? 'bg-gray-200 dark:bg-slate-700' : 'bg-white/20'}`}></div>

          {/* Dark Mode Toggle */}
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${
              isScrolled || !isHomePage 
                ? 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300' 
                : 'hover:bg-white/10 text-white'
            }`}
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun size={20} className={isScrolled || !isHomePage ? "text-yellow-500" : "text-yellow-300"} /> : <Moon size={20} />}
          </button>
          
          {user ? (
             <div className="relative ml-2" ref={userMenuRef}>
               <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`flex items-center gap-2 p-1 rounded-full transition-all ${
                  isScrolled || !isHomePage 
                  ? 'bg-brand-50 hover:bg-brand-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-brand-100 dark:border-slate-700' 
                  : 'bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20'
                }`}
               >
                 <div className="w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                   {user.name.charAt(0)}
                 </div>
                 <ChevronDown size={14} className={`mr-1 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''} ${isScrolled || !isHomePage ? 'text-gray-600' : 'text-white'}`} />
               </button>

               {/* User Dropdown */}
               {isUserMenuOpen && (
                 <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-700 py-2 animate-fade-in z-50 overflow-hidden">
                   <div className="px-4 py-2 border-b border-gray-100 dark:border-slate-700">
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Signed in as</p>
                     <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.name}</p>
                     <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                   </div>
                   
                   <a 
                    href={user.role === 'admin' ? '#/admin-dashboard' : '#/client-dashboard'}
                    onClick={(e) => { e.preventDefault(); navigate(user.role === 'admin' ? '/admin-dashboard' : '/client-dashboard'); setIsUserMenuOpen(false); }}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 transition-colors"
                   >
                     <LayoutDashboard size={16} /> My Dashboard
                   </a>
                   <a 
                    href="#"
                    onClick={(e) => { e.preventDefault(); setIsUserMenuOpen(false); }}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-brand-50 dark:hover:bg-slate-700/50 hover:text-brand-600 transition-colors"
                   >
                     <UserIcon size={16} /> Profile Settings
                   </a>
                   
                   <div className="border-t border-gray-100 dark:border-slate-700 mt-1 pt-1">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-left"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                   </div>
                 </div>
               )}
             </div>
          ) : (
             <a
               href="#/login"
               onClick={(e) => handleRouteClick(e, '/login')}
               className={`text-sm font-bold transition-all px-4 py-2 rounded-full flex items-center gap-2 cursor-pointer ${
                  isScrolled || !isHomePage 
                  ? 'text-gray-700 hover:text-brand-600 dark:text-gray-200 dark:hover:text-brand-400' 
                  : 'text-white hover:text-brand-200'
               }`}
             >
                <LogIn size={16} /> Login
             </a>
          )}

          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, '#contact')}
            className={`ml-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg cursor-pointer ${
                isScrolled || !isHomePage
                ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-brand-500/20'
                : 'bg-white text-brand-900 hover:bg-brand-50'
            }`}
          >
            Get a Quote <ArrowRight size={16} />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4 z-50">
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${
              isScrolled || !isHomePage 
                ? 'text-gray-700 dark:text-gray-300' 
                : 'text-white'
            }`}
          >
             {theme === 'dark' ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} />}
          </button>
          
          <button 
            className={`transition-colors ${isScrolled || !isHomePage ? 'text-gray-900 dark:text-white' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen 
              ? <X size={28} /> 
              : <Menu size={28} />
            }
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden fixed inset-0 z-40 bg-white dark:bg-slate-900 pt-24 px-6 transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
         <div className="flex flex-col gap-2 overflow-y-auto max-h-[calc(100vh-6rem)] custom-scrollbar pb-10">
           {user && (
             <div className="flex items-center gap-4 p-4 bg-brand-50 dark:bg-slate-800 rounded-2xl mb-2">
               <div className="w-12 h-12 bg-brand-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md">
                 {user.name.charAt(0)}
               </div>
               <div>
                 <p className="text-lg font-bold text-gray-900 dark:text-white">{user.name}</p>
                 <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
               </div>
             </div>
           )}

           {NAV_LINKS.map((link) => (
            <React.Fragment key={link.name}>
              <a
                href={link.href}
                className="text-2xl font-bold text-gray-900 dark:text-white py-3 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center cursor-pointer"
                onClick={(e) => handleAnchorClick(e, link.href)}
              >
                {link.name}
                <ChevronDown size={20} className={`transform -rotate-90 text-gray-400 ${link.name === 'Services' ? '' : 'hidden'}`} />
              </a>
              {/* Nested link for Services */}
              {link.name === 'Services' && (
                <div className="pl-4 flex flex-col gap-2 mt-2 mb-4">
                   {config.activeTools.seo && (
                      <a
                       href="#/seo-tools"
                       className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer"
                       onClick={(e) => handleRouteClick(e, '/seo-tools')}
                     >
                       <div className="bg-white dark:bg-slate-700 p-2 rounded-lg text-brand-500 shadow-sm"><Zap size={20} /></div>
                       <span className="font-semibold text-gray-800 dark:text-gray-200">SEO Tools</span>
                     </a>
                   )}
                   {config.activeTools.analytics && (
                      <a
                       href="#/data-analytics"
                       className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer"
                       onClick={(e) => handleRouteClick(e, '/data-analytics')}
                     >
                       <div className="bg-white dark:bg-slate-700 p-2 rounded-lg text-accent-500 shadow-sm"><PieChart size={20} /></div>
                       <span className="font-semibold text-gray-800 dark:text-gray-200">Data Analytics</span>
                     </a>
                   )}
                   {config.activeTools.security && (
                      <a
                       href="#/cyber-security"
                       className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer"
                       onClick={(e) => handleRouteClick(e, '/cyber-security')}
                     >
                       <div className="bg-white dark:bg-slate-700 p-2 rounded-lg text-red-500 shadow-sm"><ShieldCheck size={20} /></div>
                       <span className="font-semibold text-gray-800 dark:text-gray-200">Cybersecurity</span>
                     </a>
                   )}
                   {config.activeTools.image && (
                      <a
                       href="#/image-tools"
                       className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer"
                       onClick={(e) => handleRouteClick(e, '/image-tools')}
                     >
                       <div className="bg-white dark:bg-slate-700 p-2 rounded-lg text-purple-500 shadow-sm"><Image size={20} /></div>
                       <span className="font-semibold text-gray-800 dark:text-gray-200">Image Tools</span>
                     </a>
                   )}
                   {config.activeTools.prompts && (
                      <a
                       href="#/prompt-tools"
                       className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer"
                       onClick={(e) => handleRouteClick(e, '/prompt-tools')}
                     >
                       <div className="bg-white dark:bg-slate-700 p-2 rounded-lg text-indigo-500 shadow-sm"><MessageSquarePlus size={20} /></div>
                       <span className="font-semibold text-gray-800 dark:text-gray-200">Prompts</span>
                     </a>
                   )}
                   {config.activeTools.video && (
                      <a
                       href="#/video-tools"
                       className="p-3 bg-gray-50 dark:bg-slate-800 rounded-xl flex items-center gap-3 cursor-pointer"
                       onClick={(e) => handleRouteClick(e, '/video-tools')}
                     >
                       <div className="bg-white dark:bg-slate-700 p-2 rounded-lg text-rose-500 shadow-sm"><Film size={20} /></div>
                       <span className="font-semibold text-gray-800 dark:text-gray-200">Video Tools</span>
                     </a>
                   )}
                </div>
              )}
            </React.Fragment>
          ))}
          
          <div className="mt-6 space-y-3">
            {user ? (
               <>
                 <a
                   href={user.role === 'admin' ? '#/admin-dashboard' : '#/client-dashboard'}
                   className="w-full bg-brand-600 text-white py-4 rounded-xl text-center font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                   onClick={(e) => handleRouteClick(e, user.role === 'admin' ? '/admin-dashboard' : '/client-dashboard')}
                 >
                    <LayoutDashboard size={20} /> My Dashboard
                 </a>
                 <button
                   onClick={handleLogout}
                   className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 py-4 rounded-xl text-center font-bold flex items-center justify-center gap-2 cursor-pointer"
                 >
                    <LogOut size={20} /> Sign Out
                 </button>
               </>
            ) : (
               <a
                 href="#/login"
                 className="w-full bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white py-4 rounded-xl text-center font-bold flex items-center justify-center gap-2 cursor-pointer"
                 onClick={(e) => handleRouteClick(e, '/login')}
               >
                  <LogIn size={20} /> Client Login
               </a>
            )}

            <a
              href="#contact"
              className="block w-full bg-brand-600 text-white py-4 rounded-xl text-center font-bold shadow-lg shadow-brand-500/20 cursor-pointer"
              onClick={(e) => handleAnchorClick(e, '#contact')}
            >
              Get a Quote
            </a>
          </div>
         </div>
      </div>
    </header>
  );
};

export default Header;
