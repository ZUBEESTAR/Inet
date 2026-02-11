
import React, { useState } from 'react';
import { Search, Loader2, TrendingUp, CheckCircle2, AlertCircle, Smartphone, Zap, FileText, Type, List, Globe, Copy, Check, Lightbulb, Settings, Code, BarChart, ExternalLink, Link as LinkIcon, Split, Swords, ArrowRightLeft, ChevronRight, Unlink, Activity, Timer, ArrowRight, Menu, Download, Twitter, Linkedin, Facebook, AtSign, ShoppingCart, Lock } from 'lucide-react';
import { 
  analyzeDomain, 
  generateKeywords, 
  generateMetaTags, 
  generateWebsiteOptimization,
  analyzeBacklinks,
  analyzeContentGap,
  analyzeCompetitor,
  checkBrokenLinks,
  generateDomainSuggestions
} from '../services/geminiService';
import { 
  DomainAnalysisResult, 
  KeywordResult, 
  MetaTagsResult, 
  OptimizationResult,
  BacklinkResult,
  ContentGapResult,
  CompetitorAnalysisResult,
  BrokenLinkResult,
  DomainSuggestionResult
} from '../types';
import { authService } from '../services/authService';

type ToolType = 'domain' | 'keywords' | 'meta' | 'optimizer' | 'backlinks' | 'contentGap' | 'competitor' | 'brokenLinks' | 'namer';

const downloadFile = (filename: string, content: string, type: 'csv' | 'txt' = 'txt') => {
  const element = document.createElement('a');
  const file = new Blob([content], { type: type === 'csv' ? 'text/csv' : 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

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
        <div className="bg-brand-600 p-4 rounded-full mb-6 shadow-xl shadow-brand-500/20">
          <Lock size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Service Restricted</h3>
        <p className="text-brand-100 mb-8 max-w-sm mx-auto">
          Please log in or create an account to access our professional SEO tools and AI analysis.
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

const SEOTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('domain');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toolCategories = [
    {
      title: 'Audit & Health',
      items: [
        { id: 'domain', icon: Globe, label: 'Domain Authority', desc: 'Score & Assessment' },
        { id: 'optimizer', icon: Settings, label: 'Site Optimizer', desc: 'Technical Audit' },
        { id: 'brokenLinks', icon: Unlink, label: 'Broken Link Checker', desc: 'Link Health' },
      ]
    },
    {
      title: 'Competitive Strategy',
      items: [
         { id: 'competitor', icon: Swords, label: 'Competitor Analysis', desc: 'Head-to-Head' },
         { id: 'contentGap', icon: Split, label: 'Content Gap', desc: 'Topic Opportunities' },
         { id: 'backlinks', icon: LinkIcon, label: 'Backlink Checker', desc: 'Inbound Links' },
      ]
    },
     {
      title: 'Content & Keywords',
      items: [
        { id: 'keywords', icon: List, label: 'Keyword Generator', desc: 'Search Terms' },
        { id: 'meta', icon: Type, label: 'Meta Tag Creator', desc: 'SEO Tags' },
        { id: 'namer', icon: AtSign, label: 'Domain Suggestions', desc: 'Brandable Names' },
      ]
    }
  ];

  const activeToolData = toolCategories.flatMap(c => c.items).find(t => t.id === activeTool);

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 min-h-[800px] flex flex-col md:flex-row relative">
      
      <div className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center">
         <div className="flex items-center gap-2 font-bold text-gray-800">
            {activeToolData?.icon && <activeToolData.icon size={20} className="text-brand-600" />}
            <span>{activeToolData?.label}</span>
         </div>
         <button 
           onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
           className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
         >
            <Menu size={24} />
         </button>
      </div>

      <div className={`
         fixed inset-0 z-40 bg-slate-50 md:relative md:inset-auto md:w-72 lg:w-80 border-r border-gray-200 flex flex-col transition-transform duration-300 transform 
         ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
         <div className="p-6 border-b border-gray-200 bg-white hidden md:block">
            <div className="flex items-center gap-2 text-brand-600 font-bold text-xl">
               <Zap className="fill-current" />
               <span>SEO Suite</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">AI-Powered Intelligence</p>
         </div>
         
         <div className="flex-1 overflow-y-auto p-4 space-y-8">
            {toolCategories.map((category, idx) => (
               <div key={idx}>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
                    {category.title}
                    <span className="h-px bg-gray-200 flex-1"></span>
                  </h4>
                  <div className="space-y-1">
                     {category.items.map((tool) => {
                        const isActive = activeTool === tool.id;
                        return (
                           <button
                              key={tool.id}
                              onClick={() => {
                                 setActiveTool(tool.id as ToolType);
                                 setIsSidebarOpen(false);
                              }}
                              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                                 isActive 
                                 ? 'bg-brand-600 text-white shadow-md' 
                                 : 'text-gray-600 hover:bg-white hover:shadow-sm'
                              }`}
                           >
                              <tool.icon size={18} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-brand-500'} />
                              <div>
                                 <div className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-700'}`}>{tool.label}</div>
                                 <div className={`text-[10px] ${isActive ? 'text-brand-200' : 'text-gray-400'}`}>{tool.desc}</div>
                              </div>
                              {isActive && <ChevronRight size={14} className="ml-auto text-brand-200" />}
                           </button>
                        );
                     })}
                  </div>
               </div>
            ))}
         </div>

         <div className="p-4 bg-gray-100 border-t border-gray-200">
            <div className="bg-brand-900 rounded-xl p-4 text-white relative overflow-hidden">
               <h5 className="font-bold text-sm relative z-10">Need Custom Dev?</h5>
               <p className="text-xs text-brand-200 mt-1 relative z-10 mb-3">Get a tailored solution.</p>
               <button 
                onClick={() => { window.location.hash = '#contact'; }}
                className="inline-block text-xs bg-white text-brand-900 px-3 py-1.5 rounded-md font-bold"
               >
                 Contact Us
               </button>
            </div>
         </div>
      </div>

      <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
         <div className="bg-white border-b border-gray-200 px-8 py-6 hidden md:flex justify-between items-center shadow-sm z-10">
            <div>
               <div className="flex items-center gap-2 text-brand-600 text-sm font-bold uppercase tracking-wider mb-1">
                  {activeToolData?.icon && <activeToolData.icon size={16} />}
                  <span>{activeToolData?.label}</span>
               </div>
               <h2 className="text-2xl font-bold text-gray-900">Workspace</h2>
            </div>
         </div>

         <div className="flex-1 p-4 md:p-8 overflow-y-auto">
            <AccessRestrictedArea>
               <div className="bg-gradient-to-br from-brand-900 to-brand-800 rounded-2xl shadow-xl p-6 md:p-10 min-h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none"></div>
                  
                  <div className="relative z-10 max-w-5xl mx-auto animate-fade-in-up">
                     {activeTool === 'domain' && <DomainAnalyzer />}
                     {activeTool === 'keywords' && <KeywordGenerator />}
                     {activeTool === 'meta' && <MetaTagCreator />}
                     {activeTool === 'optimizer' && <WebsiteOptimizer />}
                     {activeTool === 'backlinks' && <BacklinkChecker />}
                     {activeTool === 'contentGap' && <ContentGapAnalyzer />}
                     {activeTool === 'competitor' && <CompetitorAnalysis />}
                     {activeTool === 'brokenLinks' && <BrokenLinkChecker />}
                     {activeTool === 'namer' && <DomainNameGenerator />}
                  </div>
               </div>
            </AccessRestrictedArea>
         </div>
      </div>
    </div>
  );
};

// Sub-components
const DomainNameGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<DomainSuggestionResult[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setIsLoading(true);
    const data = await generateDomainSuggestions(topic);
    setResults(data);
    setIsLoading(false);
  };

  return (
    <div>
      <div className="mb-8 border-b border-white/10 pb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <AtSign className="text-accent-400" /> Domain Name Suggestions
        </h2>
        <p className="text-brand-100">Generate creative, brandable domain names instantly.</p>
      </div>
      <form onSubmit={handleGenerate} className="mb-10">
         <div className="relative">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. AI Marketing Agency"
              className="w-full pl-6 pr-36 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-lg shadow-lg"
            />
            <button
              type="submit"
              disabled={isLoading || !topic}
              className="absolute right-2 top-2 bottom-2 bg-brand-600 hover:bg-brand-500 text-white px-6 rounded-lg font-medium transition-all disabled:opacity-70 flex items-center gap-2"
            >
              {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Generate'}
            </button>
         </div>
      </form>
      {results.length > 0 && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((item, idx) => (
              <div key={idx} className="bg-white/10 border border-white/10 rounded-xl p-5">
                 <h3 className="text-xl font-bold text-white">{item.domain}</h3>
                 <p className="text-brand-100 text-sm">{item.explanation}</p>
              </div>
            ))}
         </div>
      )}
    </div>
  );
};

const DomainAnalyzer: React.FC = () => {
  const [domainUrl, setDomainUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DomainAnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainUrl.trim()) return;
    setIsLoading(true);
    const data = await analyzeDomain(domainUrl);
    setResult(data);
    setIsLoading(false);
  };

  return (
    <div>
      <div className="mb-8 border-b border-white/10 pb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Globe className="text-accent-400" /> Domain Authority
        </h2>
        <p className="text-brand-100">Analyze your domain's potential authority and SEO health.</p>
      </div>
      <form onSubmit={handleAnalyze} className="mb-10">
         <div className="relative">
            <input
              type="text"
              value={domainUrl}
              onChange={(e) => setDomainUrl(e.target.value)}
              placeholder="e.g. example.com"
              className="w-full pl-6 pr-36 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-lg shadow-lg"
            />
            <button
              type="submit"
              disabled={isLoading || !domainUrl}
              className="absolute right-2 top-2 bottom-2 bg-brand-600 hover:bg-brand-500 text-white px-6 rounded-lg font-medium transition-all disabled:opacity-70 flex items-center gap-2"
            >
              {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Analyze'}
            </button>
         </div>
      </form>
      {result && (
        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 animate-fade-in-up text-center">
           <div className="text-4xl font-bold text-white mb-2">{result.score}/100</div>
           <p className="text-brand-100">{result.assessment}</p>
        </div>
      )}
    </div>
  );
};

// ... Placeholder for remaining sub-components ...
const KeywordGenerator: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Keyword Generator Module (Available in Full Version)</div>;
const MetaTagCreator: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Meta Tag Creator Module (Available in Full Version)</div>;
const BacklinkChecker: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Backlink Checker Module (Available in Full Version)</div>;
const ContentGapAnalyzer: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Content Gap Module (Available in Full Version)</div>;
const CompetitorAnalysis: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Competitor Analysis Module (Available in Full Version)</div>;
const BrokenLinkChecker: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Broken Link Module (Available in Full Version)</div>;
const WebsiteOptimizer: React.FC = () => <div className="p-8 text-center text-white/50 border border-dashed border-white/20 rounded-xl">Website Optimizer Module (Available in Full Version)</div>;

export default SEOTools;
