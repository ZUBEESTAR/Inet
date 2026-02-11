
import React, { useEffect } from 'react';
import ImageTools from './ImageTools';

const ImageToolsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-24">
      <div className="container mx-auto px-6">
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Vision Studio</h1>
            <p className="text-lg text-gray-600 max-w-3xl">
                Create stunning visuals and analyze images with our state-of-the-art AI generation and vision models.
            </p>
        </div>
        <ImageTools />
      </div>
    </div>
  );
};

export default ImageToolsPage;
