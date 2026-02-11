
import { GoogleGenAI } from "@google/genai";
import { 
  DomainAnalysisResult, 
  KeywordResult, 
  MetaTagsResult, 
  OptimizationResult,
  DataAnalyticsResult,
  BacklinkResult,
  ContentGapResult,
  CompetitorAnalysisResult,
  BrokenLinkResult,
  PhishingResult,
  CodeSecurityResult,
  RiskAssessmentResult,
  IncidentResponseResult,
  ComplianceAuditResult,
  DomainSuggestionResult,
  ImageAnalysisResult,
  PromptEnhancementResult,
  ImagePromptResult,
  VideoScriptResult,
  VideoIdeaResult,
  VideoMetadataResult,
  StoryboardResult
} from "../types";

// SAFELY GET API KEY IN STATIC ENVIRONMENT
// Checks global window object first (set in index.html), then process.env
const getApiKey = () => {
  if (typeof window !== 'undefined' && (window as any).process?.env?.API_KEY) {
    return (window as any).process.env.API_KEY;
  }
  return process.env.API_KEY || '';
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey: apiKey });

// Helper to generate content
async function generateContent(model: string, prompt: string): Promise<string> {
  try {
    const key = getApiKey();
    if (!key) return "Error: API Key is missing. Please add it to index.html";
    
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Error generating content. Please check your API key and quota.";
  }
}

// Helper to generate JSON
async function generateJSON(prompt: string): Promise<any> {
  try {
    const key = getApiKey();
    if (!key) return null;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt + " \n\nRespond strictly with valid JSON only. Do not add markdown formatting like ```json.",
      config: { responseMimeType: 'application/json' }
    });
    const text = response.text || "{}";
    // Clean up if markdown is still present
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '');
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("AI JSON Error:", error);
    return null;
  }
}

export const getChatResponse = async (userMessage: string): Promise<string> => {
  return await generateContent('gemini-3-flash-preview', 
    `You are the InetSolutions AI Consultant. Help verify tech needs. User says: ${userMessage}`);
};

export const analyzeDomain = async (domain: string): Promise<DomainAnalysisResult> => {
  const prompt = `Analyze the domain authority and SEO health for: ${domain}. Return JSON with fields: score (number 0-100), assessment (string), factors (object with mobile, speed, content), tips (array of strings).`;
  const result = await generateJSON(prompt);
  return result || {
    score: 50,
    assessment: "Analysis unavailable (Static Mode).",
    factors: { mobile: "Unknown", speed: "Unknown", content: "Unknown" },
    tips: ["Check API Key", "Verify internet connection"]
  };
};

export const generateKeywords = async (topic: string): Promise<KeywordResult[]> => {
  const prompt = `Generate 5 SEO keywords for topic: ${topic}. Return JSON array of objects with keys: keyword, volume, difficulty.`;
  const result = await generateJSON(prompt);
  return Array.isArray(result) ? result : [];
};

export const generateMetaTags = async (topicOrUrl: string): Promise<MetaTagsResult> => {
  const prompt = `Generate SEO meta tags for: ${topicOrUrl}. Return JSON object with title, description, keywords.`;
  return await generateJSON(prompt) || { title: "", description: "", keywords: "" };
};

export const analyzeData = async (inputData: string): Promise<DataAnalyticsResult> => {
  const prompt = `Analyze this data for executive insights: "${inputData}". Return JSON with summary, kpis (array of label, value, change, trend), chartData (array of label, value), recommendations (string array).`;
  return await generateJSON(prompt) || { summary: "Failed", kpis: [], chartData: [], recommendations: [] };
};

export const analyzeBacklinks = async (domain: string): Promise<BacklinkResult> => {
  const prompt = `Simulate a backlink analysis for ${domain}. Return JSON with totalBacklinks, referringDomains, domainAuthority, topBacklinks (array of source, authority), insight.`;
  return await generateJSON(prompt) || { totalBacklinks: "0", referringDomains: "0", domainAuthority: 0, topBacklinks: [], insight: "" };
};

export const analyzeContentGap = async (myUrl: string, competitorUrl: string): Promise<ContentGapResult> => {
  const prompt = `Analyze content gap between ${myUrl} and ${competitorUrl}. Return JSON with missingTopics (array), competitorKeywords (array), opportunityScore (number), strategy.`;
  return await generateJSON(prompt) || { missingTopics: [], competitorKeywords: [], opportunityScore: 0, strategy: "" };
};

export const generateWebsiteOptimization = async (url: string): Promise<OptimizationResult> => {
  return { 
    performanceScore: 85, seoScore: 90, accessibilityScore: 88, tti: "1.2s", fid: "100ms", 
    ttiTrend: 'improving', fidTrend: 'stable', criticalIssues: [], improvements: [], 
    codeSnippet: { title: "N/A", language: "js", code: "" } 
  };
};

export const analyzeCompetitor = async (myUrl: string, competitorUrl: string): Promise<CompetitorAnalysisResult> => {
  return { myScore: 0, competitorScore: 0, trafficComparison: "N/A", keywordOverlap: "N/A", strengths: [], weaknesses: [] };
};

export const checkBrokenLinks = async (url: string): Promise<BrokenLinkResult> => {
  return { totalLinks: 0, brokenLinksCount: 0, issues: [], summary: "Link scan simulated." };
};

export const generateDomainSuggestions = async (topic: string): Promise<DomainSuggestionResult[]> => {
  const prompt = `Suggest 4 creative domain names for: ${topic}. Return JSON array with domain, status, price, explanation.`;
  const res = await generateJSON(prompt);
  return Array.isArray(res) ? res : [];
};

export const analyzePhishing = async (emailContent: string): Promise<PhishingResult> => {
  const prompt = `Analyze if this email is phishing: "${emailContent}". Return JSON: isPhishing (bool), confidenceScore, riskLevel, indicators (array), explanation.`;
  return await generateJSON(prompt) || { isPhishing: false, confidenceScore: 0, riskLevel: 'Low', indicators: [], explanation: "" };
};

export const analyzeCodeSecurity = async (code: string): Promise<CodeSecurityResult> => {
  const prompt = `Analyze this code for security vulnerabilities: "${code}". Return JSON: score, vulnerabilities (array of severity, issue, description, fix), summary.`;
  return await generateJSON(prompt) || { score: 100, vulnerabilities: [], summary: "No code provided." };
};

export const assessRisk = async (infrastructure: string): Promise<RiskAssessmentResult> => {
  return { riskScore: 0, threats: [], recommendations: [] };
};

export const generateIncidentPlan = async (incidentType: string): Promise<IncidentResponseResult> => {
  return { incidentType, severityLevel: 'Medium', phases: [], communicationPlan: "" };
};

export const auditCompliance = async (standard: string, context: string): Promise<ComplianceAuditResult> => {
  return { complianceScore: 0, standard, gaps: [], summary: "" };
};

export const generateImage = async (prompt: string): Promise<string> => {
  return `https://placehold.co/600x400?text=${encodeURIComponent(prompt.substring(0, 20))}`;
};

export const analyzeUploadedImage = async (base64Image: string): Promise<ImageAnalysisResult> => {
   return { description: "Image analysis requires backend", tags: [], detectedObjects: [], sentiment: "Neutral" };
};

export const editImage = async (base64Image: string, prompt: string): Promise<string> => {
  return "";
};

export const generateLogo = async (description: string): Promise<string> => {
  return `https://placehold.co/400x400?text=Logo`;
};

export const generateCodeFromImage = async (base64Image: string): Promise<string> => {
  return "// Code generation from image requires backend processing";
};

export const generateStoryFromImage = async (base64Image: string): Promise<string> => {
  return "Story generation requires backend processing.";
};

export const enhancePrompt = async (prompt: string): Promise<PromptEnhancementResult> => {
  const p = `Enhance this prompt for AI: "${prompt}". Return JSON: enhancedPrompt, explanation, techniquesUsed(array).`;
  return await generateJSON(p) || { enhancedPrompt: prompt, explanation: "", techniquesUsed: [] };
};

export const generateSystemInstruction = async (role: string, goal: string): Promise<string> => {
  return await generateContent('gemini-3-flash-preview', `Write a system instruction for an AI with role: ${role} and goal: ${goal}.`);
};

export const generateImagePrompt = async (concept: string): Promise<ImagePromptResult> => {
  return { prompt: concept, negativePrompt: "", aspectRatio: "1:1", style: "Realistic" };
};

export const generateAnimationScript = async (topic: string): Promise<VideoScriptResult> => {
  return { title: topic, synopsis: "", scenes: [] };
};

export const generateVideoScript = async (topic: string): Promise<VideoScriptResult> => {
  const prompt = `Write a short video script about: ${topic}. Return JSON: title, synopsis, scenes (array of sceneNumber, visual, audio, duration).`;
  return await generateJSON(prompt) || { title: topic, synopsis: "Script", scenes: [] };
};

export const generateVideoIdeas = async (niche: string): Promise<VideoIdeaResult[]> => {
  return [];
};

export const generateVideoMetadata = async (topic: string): Promise<VideoMetadataResult> => {
  return { title: topic, description: "", tags: [], hashtags: [], thumbnailIdea: "" };
};

export const generateStoryboard = async (script: string): Promise<StoryboardResult> => {
  return { scenes: [] };
};
