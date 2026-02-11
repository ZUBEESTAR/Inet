import React, { useState } from 'react';
import { Search, Loader2, TrendingUp, Smartphone, Zap, FileText, Lightbulb, Link as LinkIcon, ExternalLink, Split, ArrowRight } from 'lucide-react';
import { analyzeDomain, analyzeBacklinks, analyzeContentGap } from '../services/geminiService';
import { DomainAnalysisResult, BacklinkResult, ContentGapResult } from '../types';

type ToolTab = 'authority' | 'backlinks' | 'gap';

const DomainTool: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ToolTab>('authority');
  const [isLoading, setIsLoading] = useState(false);

  // Domain Authority State
  const [domainUrl, setDomainUrl] = useState('');
  const [domainResult, setDomainResult] = useState<DomainAnalysisResult | null>(null);

  // Backlink State
  const [backlinkUrl, setBacklinkUrl] = useState('');
  const [backlinkResult, setBacklinkResult] = useState<BacklinkResult | null>(null);

  // Content Gap State
  const [gapMyUrl, setGapMyUrl] = useState('');
  const [gapCompUrl, setGapCompUrl] = useState('');
  const [gapResult, setGapResult] = useState<ContentGapResult | null>(null);

  const handleDomainAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainUrl.trim()) return;
    setIsLoading(true);
    setDomainResult(null);
    const data = await analyzeDomain(domainUrl);
    setDomainResult(data);
    setIsLoading(false);
  };

  const handleBacklinkAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!backlinkUrl.trim()) return;
    setIsLoading(true);
    setBacklinkResult(null);
    const data = await analyzeBacklinks(backlinkUrl);
    setBacklinkResult(data);
    setIsLoading(false);
  };

  const handleGapAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gapMyUrl.trim() || !gapCompUrl.trim()) return;
    setIsLoading(true);
    setGapResult(null);
    const data = await analyzeContentGap(gapMyUrl, gapCompUrl);
    setGapResult(data);
    setIsLoading(false);
  };

  return (
    <div className="mt-20 bg-gradient-to-br from-brand-900 to-brand-800 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden relative min-h-[600px]">
       {/* Backgrounds */}
       <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
       <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

       <div className="relative z-10 max-w-5xl mx-auto">
         {/* Navigation Tabs */}
         <div className="flex flex-wrap justify-center gap-4 mb-10">
            <button
              onClick={() => setActiveTab('authority')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'authority' 
                  ? 'bg-white text-brand-900 shadow-lg' 
                  : 'bg-white/10 text-brand-100 hover:bg-white/20'
              }`}
            >
              <TrendingUp size={16} /> Domain Authority
            </button>
            <button
              onClick={() => setActiveTab('backlinks')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'backlinks' 
                  ? 'bg-white text-brand-900 shadow-lg' 
                  : 'bg-white/10 text-brand-100 hover:bg-white/20'
              }`}
            >
              <LinkIcon size={16} /> Backlink Checker
            </button>
            <button
              onClick={() => setActiveTab('gap')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'gap' 
                  ? 'bg-white text-brand-900 shadow-lg' 
                  : 'bg-white/10 text-brand-100 hover:bg-white/20'
              }`}
            >
              <Split size={16} /> Content Gap
            </button>
         </div>

         {/* Content Area */}
         <div className="animate-fade-in-up">
           {activeTab === 'authority' && (
             <div className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Domain Authority Analysis</h3>
                <p className="text-brand-100 mb-8 max-w-2xl mx-auto text-lg">
                  Get an instant AI-powered analysis of your website's potential authority score, performance, and SEO health.
                </p>
                
                <form onSubmit={handleDomainAnalyze} className="relative max-w-2xl mx-auto mb-12">
                   <div className="relative flex items-center">
                    <Search className="absolute left-4 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={domainUrl}
                      onChange={(e) => setDomainUrl(e.target.value)}
                      placeholder="Enter website URL (e.g., example.com)"
                      className="w-full pl-12 pr-36 py-4 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-lg shadow-lg"
                    />
                    <button
                      type="submit"
                      disabled={isLoading || !domainUrl}
                      className="absolute right-2 bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-full font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Analyze'}
                    </button>
                   </div>
                </form>

                {domainResult && (
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-left">
                    <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                      <div className="relative w-40 h-40 flex-shrink-0 mx-auto md:mx-0">
                         <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 160 160">
                            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-brand-950/50" />
                            <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" strokeLinecap="round" strokeDasharray={440} strokeDashoffset={440 - (440 * domainResult.score) / 100} className={`transition-all duration-1000 ease-out ${domainResult.score > 70 ? 'text-accent-400' : domainResult.score > 40 ? 'text-yellow-400' : 'text-red-400'}`} />
                         </svg>
                         <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-4xl font-bold text-white">{domainResult.score}</span>
                            <span className="text-xs text-brand-200 uppercase tracking-wider">Score</span>
                         </div>
                      </div>
                      <div className="flex-grow w-full">
                        <h4 className="text-2xl font-bold text-white mb-2">AI Assessment</h4>
                        <p className="text-brand-100 text-lg mb-6 leading-relaxed">{domainResult.assessment}</p>
                        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
                           <FactorCard icon={Smartphone} label="Mobile" value={domainResult.factors?.mobile} color="text-brand-300" />
                           <FactorCard icon={Zap} label="Speed" value={domainResult.factors?.speed} color="text-yellow-300" />
                           <FactorCard icon={FileText} label="Content" value={domainResult.factors?.content} color="text-green-300" />
                        </div>
                        <div className="bg-black/20 rounded-2xl p-6 border border-white/5">
                           <h5 className="flex items-center gap-2 text-sm font-bold text-accent-400 uppercase tracking-wider mb-4">
                              <Lightbulb size={18} /> Recommended Actions
                           </h5>
                           <div className="space-y-3">
                              {domainResult.tips.map((tip, idx) => (
                                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                                   <div className="flex-shrink-0 mt-0.5">
                                      <div className="w-6 h-6 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-xs font-bold text-brand-200">{idx + 1}</div>
                                   </div>
                                   <p className="text-gray-200 text-sm leading-relaxed">{tip}</p>
                                </div>
                              ))}
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
             </div>
           )}

           {activeTab === 'backlinks' && (
             <div className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Backlink Checker</h3>
                <p className="text-brand-100 mb-8 max-w-2xl mx-auto text-lg">
                  Analyze your inbound links profile and identify high-value referral opportunities.
                </p>

                <form onSubmit={handleBacklinkAnalyze} className="relative max-w-2xl mx-auto mb-12">
                   <div className="relative flex items-center">
                    <LinkIcon className="absolute left-4 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={backlinkUrl}
                      onChange={(e) => setBacklinkUrl(e.target.value)}
                      placeholder="Enter domain (e.g., mysite.com)"
                      className="w-full pl-12 pr-36 py-4 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-lg shadow-lg"
                    />
                    <button
                      type="submit"
                      disabled={isLoading || !backlinkUrl}
                      className="absolute right-2 bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-full font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Check'}
                    </button>
                   </div>
                </form>

                {backlinkResult && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                     <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center">
                        <div className="text-4xl font-bold text-white mb-1">{backlinkResult.totalBacklinks}</div>
                        <div className="text-xs text-brand-200 uppercase tracking-wider">Total Backlinks</div>
                     </div>
                     <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center">
                        <div className="text-4xl font-bold text-white mb-1">{backlinkResult.referringDomains}</div>
                        <div className="text-xs text-brand-200 uppercase tracking-wider">Referring Domains</div>
                     </div>
                     <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center">
                        <div className={`text-4xl font-bold mb-1 ${backlinkResult.domainAuthority > 50 ? 'text-green-400' : 'text-yellow-400'}`}>{backlinkResult.domainAuthority}</div>
                        <div className="text-xs text-brand-200 uppercase tracking-wider">Authority Score</div>
                     </div>
                     
                     <div className="md:col-span-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                        <h5 className="flex items-center gap-2 text-sm font-bold text-accent-400 uppercase tracking-wider mb-4">
                           <ExternalLink size={16} /> Top Inbound Sources
                        </h5>
                        <div className="space-y-3">
                           {backlinkResult.topBacklinks.map((link, idx) => (
                             <div key={idx} className="flex justify-between items-center bg-white/5 p-4 rounded-xl hover:bg-white/10 transition-colors">
                                <span className="text-white font-medium">{link.source}</span>
                                <span className="text-xs bg-brand-500/30 text-brand-200 px-3 py-1 rounded-full">{link.authority}</span>
                             </div>
                           ))}
                        </div>
                     </div>

                     <div className="md:col-span-3 bg-brand-600/20 border border-brand-500/20 rounded-xl p-5 flex gap-3 items-start">
                        <Lightbulb className="text-brand-300 flex-shrink-0 mt-1" size={24} />
                        <p className="text-brand-100 leading-relaxed">{backlinkResult.insight}</p>
                     </div>
                  </div>
                )}
             </div>
           )}

           {activeTab === 'gap' && (
             <div className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Content Gap Analysis</h3>
                <p className="text-brand-100 mb-8 max-w-2xl mx-auto text-lg">
                  Identify missed keyword opportunities by comparing your site against a competitor.
                </p>

                <form onSubmit={handleGapAnalyze} className="relative max-w-2xl mx-auto mb-12 flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="text"
                        value={gapMyUrl}
                        onChange={(e) => setGapMyUrl(e.target.value)}
                        placeholder="Your Website URL"
                        className="w-full px-6 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-base shadow-lg"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={gapCompUrl}
                        onChange={(e) => setGapCompUrl(e.target.value)}
                        placeholder="Competitor URL"
                        className="w-full px-6 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-base shadow-lg"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading || !gapMyUrl || !gapCompUrl}
                    className="w-full bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-xl font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                  >
                    {isLoading ? <Loader2 className="animate-spin" size={20} /> : <>Find Opportunities <ArrowRight size={20} /></>}
                  </button>
                </form>

                {gapResult && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                     <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                           <h5 className="font-bold text-white text-lg">Missing Topics</h5>
                           <span className="text-xs bg-red-500/20 text-red-200 px-2 py-1 rounded">High Priority</span>
                        </div>
                        <ul className="space-y-3">
                           {gapResult.missingTopics.map((topic, i) => (
                             <li key={i} className="flex items-center gap-3 text-brand-100">
                                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                <span className="text-lg">{topic}</span>
                             </li>
                           ))}
                        </ul>
                     </div>

                     <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                           <h5 className="font-bold text-white text-lg">Opportunity Score</h5>
                           <span className="text-4xl font-bold text-accent-400">{gapResult.opportunityScore}</span>
                        </div>
                        <div className="w-full bg-gray-700/50 h-3 rounded-full overflow-hidden mb-6">
                           <div className="bg-gradient-to-r from-accent-400 to-brand-500 h-full rounded-full" style={{ width: `${gapResult.opportunityScore}%` }}></div>
                        </div>
                        <p className="text-brand-200 leading-relaxed italic border-l-2 border-accent-400 pl-4">
                          "{gapResult.strategy}"
                        </p>
                     </div>

                     <div className="md:col-span-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                        <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Competitor Keywords You Miss</h5>
                        <div className="flex flex-wrap gap-2">
                           {gapResult.competitorKeywords.map((kw, i) => (
                             <span key={i} className="bg-white/5 hover:bg-white/10 border border-white/5 px-4 py-2 rounded-lg text-brand-100 transition-colors">
                               {kw}
                             </span>
                           ))}
                        </div>
                     </div>
                  </div>
                )}
             </div>
           )}
         </div>
       </div>
    </div>
  );
};

const FactorCard: React.FC<{ icon: any, label: string, value: string, color: string }> = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center transition-colors hover:bg-white/10">
    <Icon size={20} className={`mx-auto mb-2 ${color}`} />
    <div className="text-[10px] sm:text-xs text-brand-200 uppercase tracking-wider mb-1">{label}</div>
    <div className="font-bold text-white capitalize text-sm sm:text-base">{value || 'N/A'}</div>
  </div>
);

export default DomainTool;