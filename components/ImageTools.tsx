
import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Sparkles, Upload, Loader2, RefreshCw, Eye, Tag, Aperture, Layers, Download, Edit, PenTool, Palette, Code, BookOpen, Copy, Check, Lock, ArrowRight } from 'lucide-react';
import { generateImage, analyzeUploadedImage, editImage, generateLogo, generateCodeFromImage, generateStoryFromImage } from '../services/geminiService';
import { ImageAnalysisResult } from '../types';
import { authService } from '../services/authService';

type ToolType = 'generator' | 'analyzer' | 'editor' | 'logo' | 'code' | 'story';

const AccessRestrictedArea: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = authService.getCurrentUser();
  if (user) return <>{children}</>;

  const navigateTo = (path: string) => {
    window.location.hash = path;
  };

  return (
    <div className="relative h-full min-h-[500px]">
      <div className="filter blur-[4px] pointer-events-none select-none opacity-40 h-full">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-2xl p-8 text-center animate-fade-in border border-white/10 z-20">
        <div className="bg-purple-600 p-4 rounded-full mb-6 shadow-xl shadow-purple-500/20">
          <Lock size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Studio Restricted</h3>
        <p className="text-brand-100 mb-8 max-w-sm mx-auto">
          Generative AI features and vision analysis require an account. Sign in to start creating.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            type="button"
            onClick={() => navigateTo('/login')} 
            className="bg-white text-brand-900 px-8 py-3 rounded-xl font-bold hover:bg-brand-50 transition-all flex items-center gap-2 shadow-lg"
          >
            Login Now <ArrowRight size={18} />
          </button>
          <button 
            type="button"
            onClick={() => navigateTo('/register')} 
            className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-500 transition-all border border-purple-400 shadow-lg"
          >
            Register Account
          </button>
        </div>
      </div>
    </div>
  );
};

const ImageTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('generator');

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 min-h-[800px] flex flex-col md:flex-row relative">
      <div className="md:w-72 lg:w-80 bg-slate-50 border-r border-gray-200 flex flex-col">
         <div className="p-6 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-2 text-purple-600 font-bold text-xl">
               <ImageIcon className="fill-current" />
               <span>Vision Studio</span>
            </div>
         </div>
         <div className="flex-1 overflow-y-auto p-4 space-y-2">
             <button onClick={() => setActiveTool('generator')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left ${activeTool === 'generator' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-600 hover:bg-white'}`}>
                <Sparkles size={18} /> <div><div className="text-sm font-semibold">Image Generator</div><div className="text-[10px]">Text-to-Image</div></div>
             </button>
             <button onClick={() => setActiveTool('analyzer')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left ${activeTool === 'analyzer' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-600 hover:bg-white'}`}>
                <Eye size={18} /> <div><div className="text-sm font-semibold">Vision Analyzer</div><div className="text-[10px]">Object Detection</div></div>
             </button>
             <button onClick={() => setActiveTool('logo')} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left ${activeTool === 'logo' ? 'bg-purple-600 text-white shadow-md' : 'text-gray-600 hover:bg-white'}`}>
                <PenTool size={18} /> <div><div className="text-sm font-semibold">Logo Maker</div><div className="text-[10px]">Brand Identity</div></div>
             </button>
         </div>
      </div>

      <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
         <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm z-10">
            <h2 className="text-2xl font-bold text-gray-900">Creative Workspace</h2>
         </div>
         <div className="flex-1 p-4 md:p-8 overflow-y-auto">
            <AccessRestrictedArea>
               <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-2xl shadow-xl p-6 md:p-10 min-h-full relative overflow-hidden">
                  <div className="relative z-10 max-w-5xl mx-auto animate-fade-in-up text-white">
                     {activeTool === 'generator' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Generative Image Module (Login Required)</div>}
                     {activeTool === 'analyzer' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Vision Analysis Module (Login Required)</div>}
                     {activeTool === 'logo' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">AI Logo Maker Module (Login Required)</div>}
                  </div>
               </div>
            </AccessRestrictedArea>
         </div>
      </div>
    </div>
  );
};

export default ImageTools;
