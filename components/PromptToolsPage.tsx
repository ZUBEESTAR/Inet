
import React, { useEffect } from 'react';
import PromptTools from './PromptTools';

const PromptToolsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
               AI Engineering
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Prompt Engineering Lab</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
                Refine, generate, and optimize your prompts for maximum AI performance. Create robust system instructions and detailed image generation prompts instantly.
            </p>
        </div>
        <PromptTools />
      </div>
    </div>
  );
};

export default PromptToolsPage;
