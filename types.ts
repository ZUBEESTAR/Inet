
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name
}

export interface IndustryItem {
  id: string;
  name: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  mobile: string;
  company: string;
  role: 'client' | 'admin';
  status: 'active' | 'pending' | 'rejected';
  password?: string; // In a real app, this would be hashed
  createdAt: number;
}

export interface DomainAnalysisResult {
  score: number;
  assessment: string;
  factors: {
    mobile: string;
    speed: string;
    content: string;
  };
  tips: string[];
}

export interface KeywordResult {
  keyword: string;
  volume: string;
  difficulty: string;
}

export interface MetaTagsResult {
  title: string;
  description: string;
  keywords: string;
}

export interface OptimizationIssue {
  title: string;
  impact: string;
  solution: string;
}

export interface OptimizationResult {
  performanceScore: number;
  seoScore: number;
  accessibilityScore: number;
  tti: string;
  fid: string;
  ttiTrend: 'improving' | 'regressing' | 'stable';
  fidTrend: 'improving' | 'regressing' | 'stable';
  criticalIssues: OptimizationIssue[];
  improvements: string[];
  codeSnippet: {
    title: string;
    language: string;
    code: string;
  };
}

export interface BacklinkResult {
  totalBacklinks: string;
  referringDomains: string;
  domainAuthority: number;
  topBacklinks: {
    source: string;
    authority: string;
  }[];
  insight: string;
}

export interface ContentGapResult {
  missingTopics: string[];
  competitorKeywords: string[];
  opportunityScore: number;
  strategy: string;
}

export interface CompetitorAnalysisResult {
  myScore: number;
  competitorScore: number;
  trafficComparison: string;
  keywordOverlap: string;
  strengths: string[];
  weaknesses: string[];
}

export interface DataAnalyticsResult {
  summary: string;
  kpis: {
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down' | 'neutral';
  }[];
  chartData: {
    label: string;
    value: number; // 0-100 scale for relative visualization
  }[];
  recommendations: string[];
}

export interface BrokenLinkResult {
  totalLinks: number;
  brokenLinksCount: number;
  issues: {
    url: string;
    statusCode: string;
    source: string;
  }[];
  summary: string;
}

export interface PhishingResult {
  isPhishing: boolean;
  confidenceScore: number; // 0-100
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  indicators: string[];
  explanation: string;
}

export interface CodeSecurityResult {
  score: number;
  vulnerabilities: {
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    issue: string;
    description: string;
    fix: string;
  }[];
  summary: string;
}

export interface RiskAssessmentResult {
  riskScore: number;
  threats: {
    threat: string;
    impact: string;
    likelihood: 'Low' | 'Medium' | 'High';
  }[];
  recommendations: string[];
}

export interface IncidentResponseResult {
  incidentType: string;
  severityLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  phases: {
    phase: string;
    steps: string[];
  }[];
  communicationPlan: string;
}

export interface ComplianceAuditResult {
  complianceScore: number;
  standard: string;
  gaps: {
    gap: string;
    recommendation: string;
    severity: 'Low' | 'Medium' | 'High';
  }[];
  summary: string;
}

export interface DomainSuggestionResult {
  domain: string;
  status: 'Likely Available' | 'Premium' | 'Taken';
  price: string;
  explanation: string;
}

export interface ImageAnalysisResult {
  description: string;
  tags: string[];
  detectedObjects: string[];
  sentiment: string;
}

export interface PromptEnhancementResult {
  enhancedPrompt: string;
  explanation: string;
  techniquesUsed: string[];
}

export interface ImagePromptResult {
  prompt: string;
  negativePrompt: string;
  aspectRatio: string;
  style: string;
}

export interface VideoScriptResult {
  title: string;
  synopsis: string;
  scenes: {
    sceneNumber: number;
    visual: string;
    audio: string;
    duration: string;
  }[];
}

export interface VideoIdeaResult {
  title: string;
  description: string;
  targetAudience: string;
  viralHook: string;
}

export interface VideoMetadataResult {
  title: string;
  description: string;
  tags: string[];
  hashtags: string[];
  thumbnailIdea: string;
}

export interface StoryboardResult {
  scenes: {
    sceneNumber: number;
    visualDescription: string;
    cameraAngle: string;
    audioNotes: string;
  }[];
}

export type ThemeColor = 'indigo' | 'blue' | 'purple' | 'emerald' | 'rose' | 'amber';

export interface AppConfig {
  theme: ThemeColor;
  activeTools: {
    seo: boolean;
    analytics: boolean;
    security: boolean;
    image: boolean;
    prompts: boolean;
    video: boolean;
  };
  activeServices: {
    [key: string]: boolean;
  };
}
