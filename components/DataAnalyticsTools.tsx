
import React, { useState } from 'react';
import { PieChart, Loader2, BarChart, Lightbulb, ArrowUpRight, ArrowDownRight, Minus, ChevronRight, Zap, Lock, ArrowRight } from 'lucide-react';
import { analyzeData } from '../services/geminiService';
import { DataAnalyticsResult } from '../types';
import { authService } from '../services/authService';

type ToolType = 'general';

const AccessRestrictedArea: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = authService.getCurrentUser();
  if (user) return <>{children}</>;

  const navigateTo = (path: string) => {
    window.location.hash = path;
  };

  return (
    <div className="relative">
      <div className="filter blur-[4px] pointer-events-none select-none opacity-40">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm rounded-2xl p-8 text-center animate-fade-in border border-white/10 z-20">
        <div className="bg-accent-500 p-4 rounded-full mb-6 shadow-xl shadow-accent-500/20">
          <Lock size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Service Restricted</h3>
        <p className="text-brand-100 mb-8 max-w-sm mx-auto">
          Please log in or create an account to access our professional Data Analytics tools and AI insights.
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
            className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-500 transition-all border border-brand-400 shadow-lg"
          >
            Register Account
          </button>
        </div>
      </div>
    </div>
  );
};

const DataAnalyticsTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('general');

  const tools = [
    { id: 'general', icon: PieChart, label: 'Executive Insights', desc: 'Summary, KPIs & Strategy' },
  ];
  
  return (
    <div className="mt-12 bg-gradient-to-br from-brand-900 to-brand-800 rounded-3xl shadow-2xl overflow-hidden relative min-h-[800px]">
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="relative z-10 h-full flex flex-col">
        <div className="p-8 pb-0 md:p-12 md:pb-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-white/10 pb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-800/50 border border-brand-700 backdrop-blur-sm px-4 py-1.5 rounded-full text-accent-400 text-sm font-medium mb-4">
                <Zap size={16} />
                <span>AI Data Suite</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Data Analytics Hub
              </h3>
              <p className="text-brand-100 max-w-xl">
                Transform raw data into actionable strategic insights using our advanced AI models.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row flex-grow">
          <div className="lg:w-80 flex-shrink-0 bg-black/10 border-r border-white/5 p-4 lg:p-6 overflow-x-auto lg:overflow-visible">
            <div className="flex lg:flex-col gap-2 min-w-max lg:min-w-0">
              {tools.map((tool) => {
                const isActive = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTool(tool.id as ToolType)}
                    className={`group w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-200 ${
                      isActive 
                        ? 'bg-white text-brand-900 shadow-lg translate-x-1' 
                        : 'text-brand-100 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <div className={`p-2 rounded-lg transition-colors ${
                      isActive ? 'bg-brand-100 text-brand-600' : 'bg-white/5 text-brand-300 group-hover:text-white'
                    }`}>
                      <tool.icon size={20} />
                    </div>
                    <div>
                      <div className={`font-semibold text-sm ${isActive ? 'text-brand-900' : 'text-gray-100'}`}>
                        {tool.label}
                      </div>
                      <div className={`text-xs ${isActive ? 'text-brand-600' : 'text-brand-300 group-hover:text-brand-200'}`}>
                        {tool.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-grow p-6 md:p-12 bg-white/5 lg:bg-transparent">
             <AccessRestrictedArea>
               <div className="max-w-4xl mx-auto animate-fade-in-up">
                  {activeTool === 'general' && <GeneralAnalyticsTool />}
               </div>
             </AccessRestrictedArea>
          </div>
        </div>
      </div>
    </div>
  );
};

const GeneralAnalyticsTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DataAnalyticsResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setIsLoading(true);
    const data = await analyzeData(input);
    setResult(data);
    setIsLoading(false);
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <PieChart className="text-accent-400" /> Executive Insights
        </h2>
        <p className="text-brand-100">Paste your raw data to get instant executive insights.</p>
      </div>

      <form onSubmit={handleAnalyze} className="mb-10">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. Monthly traffic for Q1: Jan 10k, Feb 12k, Mar 15k..."
            className="w-full px-4 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-base shadow-lg h-32 resize-none"
          />
          <div className="absolute bottom-3 right-3">
             <button
              type="submit"
              disabled={isLoading || !input}
              className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-lg font-medium transition-all disabled:opacity-70 flex items-center justify-center gap-2 text-sm shadow-md"
            >
              {isLoading ? <Loader2 className="animate-spin" size={16} /> : 'Analyze Data'}
            </button>
          </div>
        </div>
      </form>

      {result && (
        <div className="space-y-6 animate-fade-in-up text-white">
          <div className="bg-brand-600/20 border border-brand-500/20 rounded-xl p-5">
            <h5 className="text-brand-200 text-xs font-bold uppercase tracking-wider mb-2">Summary</h5>
            <p>{result.summary}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataAnalyticsTools;
