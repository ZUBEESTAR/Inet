
import React, { useEffect } from 'react';
import VideoTools from './VideoTools';

const VideoToolsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
               Video Production
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Video Studio</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
                Generate professional videos, write scripts, and brainstorm viral concepts using the power of Veo and Gemini.
            </p>
        </div>
        <VideoTools />
      </div>
    </div>
  );
};

export default VideoToolsPage;
