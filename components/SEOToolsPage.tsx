import React, { useEffect } from 'react';
import SEOTools from './SEOTools';

const SEOToolsPage: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">SEO & Digital Intelligence Suite</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
                Leverage our advanced AI-powered tools to analyze your domain authority, discover high-impact keywords, and generate optimized meta tags instantly.
            </p>
        </div>
        <SEOTools />
      </div>
    </div>
  );
};

export default SEOToolsPage;