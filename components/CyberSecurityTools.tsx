
import React, { useState } from 'react';
import { ShieldAlert, Terminal, Lock, CheckCircle2, AlertTriangle, AlertOctagon, Loader2, ChevronRight, Download, FileCode, Mail, Server, ClipboardList, FileCheck, Play, ArrowRight } from 'lucide-react';
import { analyzePhishing, analyzeCodeSecurity, assessRisk, generateIncidentPlan, auditCompliance } from '../services/geminiService';
import { PhishingResult, CodeSecurityResult, RiskAssessmentResult, IncidentResponseResult, ComplianceAuditResult } from '../types';
import { authService } from '../services/authService';

type ToolType = 'phishing' | 'code' | 'risk' | 'incident' | 'compliance';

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
        <div className="bg-red-600 p-4 rounded-full mb-6 shadow-xl shadow-red-500/20">
          <Lock size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Security Restricted</h3>
        <p className="text-brand-100 mb-8 max-w-sm mx-auto">
          Access to our threat intelligence and security auditing tools requires a valid client account.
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
            className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-500 transition-all border border-red-400 shadow-lg"
          >
            Register Account
          </button>
        </div>
      </div>
    </div>
  );
};

const CyberSecurityTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>('phishing');

  const tools = [
    { id: 'phishing', icon: Mail, label: 'Phishing Detector', desc: 'Email Analysis' },
    { id: 'code', icon: FileCode, label: 'Code Sentinel', desc: 'SAST Audit' },
    { id: 'risk', icon: Server, label: 'Risk Assessor', desc: 'Threat Modeling' },
    { id: 'incident', icon: ClipboardList, label: 'Incident Planner', desc: 'Response Playbooks' },
    { id: 'compliance', icon: FileCheck, label: 'Compliance Auditor', desc: 'Policy Check (GDPR/ISO)' },
  ];

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 min-h-[800px] flex flex-col md:flex-row relative">
      <div className="md:w-72 lg:w-80 bg-slate-50 border-r border-gray-200 flex flex-col">
         <div className="p-6 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-2 text-red-600 font-bold text-xl">
               <ShieldAlert className="fill-current" />
               <span>CyberGuard</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">AI Security Suite</p>
         </div>
         <div className="flex-1 overflow-y-auto p-4 space-y-2">
             {tools.map((tool) => {
                const isActive = activeTool === tool.id;
                return (
                   <button
                      key={tool.id}
                      onClick={() => setActiveTool(tool.id as ToolType)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all duration-200 group ${
                         isActive ? 'bg-red-600 text-white shadow-md' : 'text-gray-600 hover:bg-white'
                      }`}
                   >
                      <tool.icon size={18} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-red-500'} />
                      <div>
                         <div className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-700'}`}>{tool.label}</div>
                         <div className={`text-[10px] ${isActive ? 'text-red-200' : 'text-gray-400'}`}>{tool.desc}</div>
                      </div>
                   </button>
                );
             })}
         </div>
      </div>

      <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
         <div className="bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center shadow-sm z-10">
            <h2 className="text-2xl font-bold text-gray-900">Security Workspace</h2>
         </div>
         <div className="flex-1 p-4 md:p-8 overflow-y-auto">
            <AccessRestrictedArea>
               <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-xl p-6 md:p-10 min-h-full relative overflow-hidden">
                  <div className="relative z-10 max-w-5xl mx-auto animate-fade-in-up">
                     {activeTool === 'phishing' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Phishing Detection Module (Client Access Required)</div>}
                     {activeTool === 'code' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Security Audit Module (Client Access Required)</div>}
                     {activeTool === 'risk' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Risk Assessment Module (Client Access Required)</div>}
                     {activeTool === 'incident' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Incident Response Module (Client Access Required)</div>}
                     {activeTool === 'compliance' && <div className="p-12 text-center text-white/50 border border-dashed border-white/20 rounded-2xl">Compliance Audit Module (Client Access Required)</div>}
                  </div>
               </div>
            </AccessRestrictedArea>
         </div>
      </div>
    </div>
  );
};

export default CyberSecurityTools;
