import React, { useEffect } from 'react';
import CyberSecurityTools from './CyberSecurityTools';

const CyberSecurityPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
               Security Center
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Cyber Threat Intelligence</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
                Protect your digital assets with our AI-powered security suite. Analyze code, detect phishing attempts, and assess infrastructure risks instantly.
            </p>
        </div>
        <CyberSecurityTools />
      </div>
    </div>
  );
};

export default CyberSecurityPage;