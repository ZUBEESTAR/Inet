
import React, { useState, useEffect } from 'react';
import { Video, Film, FileVideo, Sparkles, Loader2, Play, Download, Copy, Clapperboard, Lightbulb, User, Code, List, Layout, Hash, Lock, ArrowRight } from 'lucide-react';
import { generateAnimationScript, generateVideoScript, generateVideoIdeas, generateVideoMetadata, generateStoryboard } from '../services/geminiService';
import { VideoScriptResult, VideoIdeaResult, VideoMetadataResult, StoryboardResult } from '../types';
import { authService } from '../services/authService';

type ToolType = 'generator' | 'script' | 'ideas' | 'metadata' | 'storyboard';

const AccessRestrictedArea: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = authService.getCurrentUser();
  if (user) return <>{children}</>;

  const navigateTo = (path: string) => {
    window.location.hash = path;
  };

  return (
    <div className="relative h-full">
      <div className="filter blur-[4px] pointer-events-none select-none opacity-40">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-2xl p-8 text-center animate-fade-in border border-white/10 z-20">
        <div className="bg-rose-600 p-4 rounded-full mb-6 shadow-xl shadow-rose-500/20">
          <Lock size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Studio Restricted</h3>
        <p className="text-brand-100 mb-8 max-w-sm mx-auto">
          AI Video generation and scriptwriting require an account. Join InetSolutions to unlock these tools.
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
            className="bg-rose-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-rose-500 transition-all border border-rose-400 shadow-lg"
          >
            Register Account
          </button>
        </div>
      </div>
    </div>
  );
};

const VideoTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('generator');
  const tools = [
    { id: 'generator', icon: Film, label: 'Animation Generator', desc: 'Text-to-Animation' },
    { id: 'script', icon: FileVideo, label: 'Script Writer', desc: 'AI Screenplays' },
    { id: 'metadata', icon: Hash, label: 'Metadata Optimizer', desc: 'SEO for Video' },
  ];

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 min-h-[800px] flex flex-col md:flex-row relative">
      <div className="md:w-72 lg:w-80 bg-slate-50 border-r border-gray-200 flex flex-col">
         <div className="p-6 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-xl">
               <Video className="fill-current" />
               <span>Video Studio</span>
            </div>
         </div>
         <div className="flex-1 overflow-y-auto p-4 space-y-2">
             {tools.map((tool) => (
                <button key={tool.id} onClick={() => setActiveTool(tool.id as ToolType)} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left ${activeTool === tool.id ? 'bg-rose-600 text-white shadow-md' : 'text-gray-600 hover:bg-white'}`}>
                   <tool.icon size={18} /> <div><div className="text-sm font-semibold">{tool.label}</div><div className="text-[10px]">{tool.desc}</div></div>
                </button>
             ))}
         </div>
      </div>
      <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
         <div className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm z-10">
            <h2 className="text-2xl font-bold text-gray-900">Production Suite</h2>
         </div>
         <div className="flex-1 p-4 md:p-8 overflow-y-auto">
            <AccessRestrictedArea>
               <div className="bg-gradient-to-br from-rose-900 to-pink-900 rounded-2xl shadow-xl p-6 md:p-10 min-h-full relative overflow-hidden text-white">
                  <div className="relative z-10 max-w-5xl mx-auto animate-fade-in-up">
                     {activeTool === 'generator' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Video Animation Module (Login Required)</div>}
                     {activeTool === 'script' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Scripting Module (Login Required)</div>}
                     {activeTool === 'metadata' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">SEO Optimization Module (Login Required)</div>}
                  </div>
               </div>
            </AccessRestrictedArea>
         </div>
      </div>
    </div>
  );
};

export default VideoTools;
