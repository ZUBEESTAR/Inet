import React, { useEffect } from 'react';
import DataAnalyticsTools from './DataAnalyticsTools';

const DataAnalyticsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Data Analytics Suite</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
                Unlock the power of your data with AI-driven insights, automated reporting, and strategic recommendations.
            </p>
        </div>
        <DataAnalyticsTools />
      </div>
    </div>
  );
};

export default DataAnalyticsPage;