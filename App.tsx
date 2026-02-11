
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import SEOToolsPage from './components/SEOToolsPage';
import DataAnalyticsPage from './components/DataAnalyticsPage';
import CyberSecurityPage from './components/CyberSecurityPage';
import ImageToolsPage from './components/ImageToolsPage';
import PromptToolsPage from './components/PromptToolsPage';
import VideoToolsPage from './components/VideoToolsPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ClientDashboard from './components/ClientDashboard';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import { configService } from './services/configService';
import { authService } from './services/authService';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    return hash || '/';
  });

  useEffect(() => {
    configService.init();

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const newPath = hash || '/';
      
      // If navigating to login, store where we came from to allow redirecting back
      if (newPath === '/login' && currentPath !== '/login' && currentPath !== '/register') {
        sessionStorage.setItem('redirectAfterLogin', currentPath);
      }
      
      setCurrentPath(newPath);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentPath]);

  const renderContent = () => {
    const user = authService.getCurrentUser();
    // Only dashboards are strictly protected. Tool pages are now public for viewing.
    const strictlyProtectedPaths = [
      '/client-dashboard',
      '/admin-dashboard'
    ];

    if (strictlyProtectedPaths.includes(currentPath) && !user) {
      window.location.hash = '/login';
      return <LoginPage />;
    }

    switch (currentPath) {
      case '/':
      case '':
        return <HomePage />;
      case '/seo-tools':
        return <SEOToolsPage />;
      case '/data-analytics':
        return <DataAnalyticsPage />;
      case '/cyber-security':
        return <CyberSecurityPage />;
      case '/image-tools':
        return <ImageToolsPage />;
      case '/prompt-tools':
        return <PromptToolsPage />;
      case '/video-tools':
        return <VideoToolsPage />;
      case '/login':
        return <LoginPage />;
      case '/register':
        return <RegisterPage />;
      case '/client-dashboard':
        return <ClientDashboard />;
      case '/admin-dashboard':
        return <AdminDashboard />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow">
          <div key={currentPath} className="animate-fade-in w-full h-full">
            {renderContent()}
          </div>
        </main>
        <Footer />
        <AIConsultant />
    </div>
  );
};

export default App;
