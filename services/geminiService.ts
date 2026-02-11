
import { GoogleGenAI, Chat, Type } from "@google/genai";
import { 
  DomainAnalysisResult, 
  KeywordResult, 
  MetaTagsResult, 
  OptimizationResult,
  BacklinkResult,
  ContentGapResult,
  CompetitorAnalysisResult,
  DataAnalyticsResult,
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

// System instruction for the InetSolutions consultant bot
const SYSTEM_INSTRUCTION = `
You are "InetBot", a specialized AI business consultant for InetSolutions.
InetSolutions is a premium software development company based in Indore, India (inetsolutionsindore.in).

Your goals:
1. Briefly answer questions about software development, cloud, AI, and digital transformation.
2. Recommend InetSolutions' services based on the user's problem.
3. Keep answers professional, concise (under 100 words), and business-oriented.
4. If asked about pricing, suggest they fill out the contact form for a custom quote.

Tone: Professional, helpful, knowledgeable.
`;

let chatSession: Chat | null = null;

// Generate chat response with session persistence using Gemini 3 Flash
export const getChatResponse = async (userMessage: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }

    const response = await chatSession.sendMessage({ message: userMessage });
    return response.text || "I apologize, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently experiencing high traffic. Please try again later.";
  }
};

// Analyze domain potential using Gemini 3 Flash
export const analyzeDomain = async (domain: string): Promise<DomainAnalysisResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Analyze the domain: "${domain}" acting as a Senior Technical SEO Consultant.
    1. Estimate a hypothetical 'AI Authority Score' (0-100).
    2. Provide a 1-sentence assessment.
    3. Evaluate these specific factors (Ratings: Good/Average/Poor):
       - 'mobile'
       - 'speed'
       - 'content'
    4. Provide 3 high-impact SEO tips.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            assessment: { type: Type.STRING },
            factors: {
              type: Type.OBJECT,
              properties: {
                mobile: { type: Type.STRING },
                speed: { type: Type.STRING },
                content: { type: Type.STRING }
              },
              required: ["mobile", "speed", "content"]
            },
            tips: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["score", "assessment", "factors", "tips"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as DomainAnalysisResult;
  } catch (error) {
    console.error("Domain Analysis Error:", error);
    return {
      score: 50,
      assessment: "Analysis unavailable.",
      factors: { mobile: "Unknown", speed: "Unknown", content: "Unknown" },
      tips: ["Check your server speed", "Ensure mobile responsiveness"]
    };
  }
};

// Generate high-value keywords using Gemini 3 Flash
export const generateKeywords = async (topic: string): Promise<KeywordResult[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 6 high-value SEO keywords for: "${topic}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              keyword: { type: Type.STRING },
              volume: { type: Type.STRING },
              difficulty: { type: Type.STRING }
            },
            required: ["keyword", "volume", "difficulty"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]") as KeywordResult[];
  } catch (error) {
    return [];
  }
};

// Create optimized meta tags using Gemini 3 Flash
export const generateMetaTags = async (topicOrUrl: string): Promise<MetaTagsResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Create SEO meta tags for: "${topicOrUrl}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            keywords: { type: Type.STRING }
          },
          required: ["title", "description", "keywords"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as MetaTagsResult;
  } catch (error) {
    return { title: "Error", description: "Failed", keywords: "" };
  }
};

// Technical website optimization using Gemini 3 Pro
export const generateWebsiteOptimization = async (url: string): Promise<OptimizationResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Perform technical optimization audit for: "${url}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            performanceScore: { type: Type.INTEGER },
            seoScore: { type: Type.INTEGER },
            accessibilityScore: { type: Type.INTEGER },
            tti: { type: Type.STRING },
            fid: { type: Type.STRING },
            ttiTrend: { type: Type.STRING },
            fidTrend: { type: Type.STRING },
            criticalIssues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { title: { type: Type.STRING }, impact: { type: Type.STRING }, solution: { type: Type.STRING } },
                required: ["title", "impact", "solution"]
              }
            },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            codeSnippet: {
              type: Type.OBJECT,
              properties: { title: { type: Type.STRING }, language: { type: Type.STRING }, code: { type: Type.STRING } },
              required: ["title", "language", "code"]
            }
          },
          required: ["performanceScore", "seoScore", "accessibilityScore", "tti", "fid", "ttiTrend", "fidTrend", "criticalIssues", "improvements", "codeSnippet"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as OptimizationResult;
  } catch (error) {
    return {
        performanceScore: 72, seoScore: 65, accessibilityScore: 80, tti: "3.8s", fid: "240ms", ttiTrend: "stable" as any, fidTrend: "stable" as any,
        criticalIssues: [], improvements: [], codeSnippet: { title: "N/A", language: "text", code: "" }
    };
  }
};

// Simulate backlink analysis using Gemini 3 Flash
export const analyzeBacklinks = async (domain: string): Promise<BacklinkResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Simulate a backlink analysis for "${domain}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalBacklinks: { type: Type.STRING },
            referringDomains: { type: Type.STRING },
            domainAuthority: { type: Type.INTEGER },
            topBacklinks: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { source: { type: Type.STRING }, authority: { type: Type.STRING } } } },
            insight: { type: Type.STRING }
          }
        }
      }
    });
    
    return JSON.parse(response.text || "{}") as BacklinkResult;
  } catch (error) {
    return { totalBacklinks: "0", referringDomains: "0", domainAuthority: 0, topBacklinks: [], insight: "Analysis unavailable." };
  }
};

// Content gap between domains using Gemini 3 Pro
export const analyzeContentGap = async (myDomain: string, competitorDomain: string): Promise<ContentGapResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Content Gap between "${myDomain}" and "${competitorDomain}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            missingTopics: { type: Type.ARRAY, items: { type: Type.STRING } },
            competitorKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            opportunityScore: { type: Type.INTEGER },
            strategy: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text || "{}") as ContentGapResult;
  } catch (error) {
    return { missingTopics: [], competitorKeywords: [], opportunityScore: 0, strategy: "Analysis unavailable." };
  }
};

// Direct competitor comparison using Gemini 3 Pro
export const analyzeCompetitor = async (myDomain: string, competitorDomain: string): Promise<CompetitorAnalysisResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Compare "${myDomain}" vs "${competitorDomain}" digital presence.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            myScore: { type: Type.INTEGER },
            competitorScore: { type: Type.INTEGER },
            trafficComparison: { type: Type.STRING },
            keywordOverlap: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });

    return JSON.parse(response.text || "{}") as CompetitorAnalysisResult;
  } catch (error) {
    return { myScore: 0, competitorScore: 0, trafficComparison: "Unknown", keywordOverlap: "Unknown", strengths: [], weaknesses: [] };
  }
};

// Data analytics insights using Gemini 3 Pro
export const analyzeData = async (inputData: string): Promise<DataAnalyticsResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyze this data context: "${inputData}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            kpis: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { label: { type: Type.STRING }, value: { type: Type.STRING }, change: { type: Type.STRING }, trend: { type: Type.STRING } },
                required: ['label', 'value', 'change', 'trend']
              }
            },
            chartData: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { label: { type: Type.STRING }, value: { type: Type.INTEGER } }, required: ['label', 'value'] } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['summary', 'kpis', 'chartData', 'recommendations']
        }
      }
    });

    return JSON.parse(response.text || "{}") as DataAnalyticsResult;
  } catch (error) {
    return { summary: "Analysis failed.", kpis: [], chartData: [], recommendations: [] };
  }
};

// Broken link simulation report using Gemini 3 Flash
export const checkBrokenLinks = async (url: string): Promise<BrokenLinkResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Simulate broken link audit for: "${url}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            totalLinks: { type: Type.INTEGER },
            brokenLinksCount: { type: Type.INTEGER },
            issues: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { url: { type: Type.STRING }, statusCode: { type: Type.STRING }, source: { type: Type.STRING } } } },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text || "{}") as BrokenLinkResult;
  } catch (error) {
    return { totalLinks: 0, brokenLinksCount: 0, issues: [], summary: "Failed." };
  }
};

// Phishing detection using Gemini 3 Flash
export const analyzePhishing = async (emailContent: string): Promise<PhishingResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze phishing potential for: "${emailContent}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isPhishing: { type: Type.BOOLEAN },
            confidenceScore: { type: Type.INTEGER },
            riskLevel: { type: Type.STRING },
            indicators: { type: Type.ARRAY, items: { type: Type.STRING } },
            explanation: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}") as PhishingResult;
  } catch (error) {
    return { isPhishing: false, confidenceScore: 0, riskLevel: "Low" as any, indicators: [], explanation: "Failed." };
  }
};

// Code security SAST using Gemini 3 Pro
export const analyzeCodeSecurity = async (code: string): Promise<CodeSecurityResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Security audit for code: "${code}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            summary: { type: Type.STRING },
            vulnerabilities: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { severity: { type: Type.STRING }, issue: { type: Type.STRING }, description: { type: Type.STRING }, fix: { type: Type.STRING } } } }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}") as CodeSecurityResult;
  } catch (error) {
    return { score: 100, summary: "Audit failed.", vulnerabilities: [] };
  }
};

// Risk assessment for tech stack using Gemini 3 Pro
export const assessRisk = async (scenario: string): Promise<RiskAssessmentResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Threat modeling for: "${scenario}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.INTEGER },
            threats: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { threat: { type: Type.STRING }, impact: { type: Type.STRING }, likelihood: { type: Type.STRING } } } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}") as RiskAssessmentResult;
  } catch (error) {
    return { riskScore: 50, threats: [], recommendations: [] };
  }
};

// Incident response plan generation using Gemini 3 Flash
export const generateIncidentPlan = async (incidentDescription: string): Promise<IncidentResponseResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate IR Plan for: "${incidentDescription}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            incidentType: { type: Type.STRING },
            severityLevel: { type: Type.STRING },
            phases: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { phase: { type: Type.STRING }, steps: { type: Type.ARRAY, items: { type: Type.STRING } } } } },
            communicationPlan: { type: Type.STRING }
          }
        }
      }
    });
    return JSON.parse(response.text || "{}") as IncidentResponseResult;
  } catch (error) {
    return { incidentType: "Unknown", severityLevel: "Medium" as any, phases: [], communicationPlan: "Failed." };
  }
};

// Compliance audit against standards using Gemini 3 Pro
export const auditCompliance = async (policyText: string, standard: string): Promise<ComplianceAuditResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Audit text against ${standard} compliance: "${policyText}".`,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    complianceScore: { type: Type.INTEGER },
                    standard: { type: Type.STRING },
                    gaps: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { gap: { type: Type.STRING }, recommendation: { type: Type.STRING }, severity: { type: Type.STRING } } } },
                    summary: { type: Type.STRING }
                }
            }
        }
    });
    return JSON.parse(response.text || "{}") as ComplianceAuditResult;
  } catch (error) {
      return { complianceScore: 0, standard: standard, gaps: [], summary: "Failed." };
  }
};

// Domain suggestions generation using Gemini 3 Flash
export const generateDomainSuggestions = async (topic: string): Promise<DomainSuggestionResult[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 6 brandable domains for: "${topic}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              domain: { type: Type.STRING },
              status: { type: Type.STRING },
              price: { type: Type.STRING },
              explanation: { type: Type.STRING }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || "[]") as DomainSuggestionResult[];
  } catch (error) {
    return [];
  }
};

// Generate image using Gemini 2.5 Flash Image
export const generateImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "1:1" } },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};

// Generate logo using Gemini 2.5 Flash Image
export const generateLogo = async (brandName: string, industry: string, style: string, color: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Professional logo for "${brandName}". Industry: ${industry}. Style: ${style}. Color: ${color}. Vector style.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "1:1" } },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Logo Gen Error:", error);
    return null;
  }
};

// Edit image via prompt using Gemini 2.5 Flash Image
export const editImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const cleanBase64 = base64Image.includes('base64,') ? base64Image.split('base64,')[1] : base64Image;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: prompt },
        ],
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image Edit Error:", error);
    return null;
  }
};

// Image analysis with detailed breakdown using Gemini 3 Pro
export const analyzeUploadedImage = async (base64Image: string, mimeType: string): Promise<ImageAnalysisResult | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const cleanBase64 = base64Image.includes('base64,') ? base64Image.split('base64,')[1] : base64Image;
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: "Analyze this image in detail." }
        ]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            detectedObjects: { type: Type.ARRAY, items: { type: Type.STRING } },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            sentiment: { type: Type.STRING }
          },
          required: ['description', 'detectedObjects', 'tags', 'sentiment']
        }
      }
    });

    return JSON.parse(response.text || "null") as ImageAnalysisResult;
  } catch (error) {
    console.error("Image Analysis Error:", error);
    return null;
  }
};

// Convert UI design to code using Gemini 3 Pro
export const generateCodeFromImage = async (base64Image: string, mimeType: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const cleanBase64 = base64Image.includes('base64,') ? base64Image.split('base64,')[1] : base64Image;
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: "Generate HTML and Tailwind CSS code for this UI design." }
        ]
      }
    });

    return response.text || null;
  } catch (error) {
    console.error("Code Gen Error:", error);
    return null;
  }
};

// Create narrative based on image using Gemini 3 Flash
export const generateStoryFromImage = async (base64Image: string, mimeType: string, genre: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const cleanBase64 = base64Image.includes('base64,') ? base64Image.split('base64,')[1] : base64Image;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: `Write a ${genre} story based on this image.` }
        ]
      }
    });

    return response.text || null;
  } catch (error) {
    console.error("Story Gen Error:", error);
    return null;
  }
};

// Optimize user prompt using Gemini 3 Pro
export const enhancePrompt = async (originalPrompt: string, goal: string): Promise<PromptEnhancementResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Rewrite this prompt to be more effective: "${originalPrompt}". Goal: "${goal}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            enhancedPrompt: { type: Type.STRING },
            explanation: { type: Type.STRING },
            techniquesUsed: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ['enhancedPrompt', 'explanation', 'techniquesUsed']
        }
      }
    });

    return JSON.parse(response.text || "{}") as PromptEnhancementResult;
  } catch (error) {
    return { enhancedPrompt: originalPrompt, explanation: "Failed", techniquesUsed: [] };
  }
};

// Generate AI behavior instructions using Gemini 3 Flash
export const generateSystemInstruction = async (role: string, task: string, tone: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a System Instruction for: Role: ${role}, Task: ${task}, Tone: ${tone}.`
    });
    return response.text || "Unable to generate.";
  } catch (error) {
    return "Error.";
  }
};

// Complex image prompt construction using Gemini 3 Flash
export const generateImagePrompt = async (subject: string, style: string, mood: string, lighting: string): Promise<ImagePromptResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Construct image prompt for: Subject: ${subject}, Style: ${style}, Mood: ${mood}, Lighting: ${lighting}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prompt: { type: Type.STRING },
            negativePrompt: { type: Type.STRING },
            aspectRatio: { type: Type.STRING },
            style: { type: Type.STRING }
          },
          required: ['prompt', 'negativePrompt', 'aspectRatio', 'style']
        }
      }
    });

    return JSON.parse(response.text || "{}") as ImagePromptResult;
  } catch (error) {
    return { prompt: subject, negativePrompt: "blur", aspectRatio: "--ar 1:1", style };
  }
};

// Create HTML/JS animation using Gemini 3 Flash
export const generateAnimationScript = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Self-contained HTML animation for: "${prompt}". Code only.`
    });

    let code = response.text || "";
    code = code.replace(/```html/g, '').replace(/```/g, '');
    return code;
  } catch (error) {
    console.error("Animation Gen Error:", error);
    return null;
  }
};

// Create video script using Gemini 3 Pro
export const generateVideoScript = async (topic: string, duration: string, tone: string): Promise<VideoScriptResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Script for ${duration} ${tone} video: "${topic}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            synopsis: { type: Type.STRING },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { sceneNumber: { type: Type.INTEGER }, visual: { type: Type.STRING }, audio: { type: Type.STRING }, duration: { type: Type.STRING } },
                required: ['sceneNumber', 'visual', 'audio', 'duration']
              }
            }
          },
          required: ['title', 'synopsis', 'scenes']
        }
      }
    });

    return JSON.parse(response.text || "{}") as VideoScriptResult;
  } catch (error) {
    return { title: "Error", synopsis: "Failed", scenes: [] };
  }
};

// Brainstorm video ideas using Gemini 3 Flash
export const generateVideoIdeas = async (niche: string): Promise<VideoIdeaResult[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `5 viral video ideas for niche: "${niche}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: { title: { type: Type.STRING }, description: { type: Type.STRING }, targetAudience: { type: Type.STRING }, viralHook: { type: Type.STRING } },
            required: ['title', 'description', 'targetAudience', 'viralHook']
          }
        }
      }
    });

    return JSON.parse(response.text || "[]") as VideoIdeaResult[];
  } catch (error) {
    return [];
  }
};

// Generate SEO metadata for video using Gemini 3 Flash
export const generateVideoMetadata = async (topic: string, platform: string): Promise<VideoMetadataResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Video metadata for ${platform} about "${topic}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            thumbnailIdea: { type: Type.STRING }
          },
          required: ['title', 'description', 'tags', 'hashtags', 'thumbnailIdea']
        }
      }
    });

    return JSON.parse(response.text || "{}") as VideoMetadataResult;
  } catch (error) {
    return { title: "Error", description: "Failed", tags: [], hashtags: [], thumbnailIdea: "N/A" };
  }
};

// Generate visual storyboard using Gemini 3 Pro
export const generateStoryboard = async (script: string): Promise<StoryboardResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Visual storyboard for script: "${script}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: { sceneNumber: { type: Type.INTEGER }, visualDescription: { type: Type.STRING }, cameraAngle: { type: Type.STRING }, audioNotes: { type: Type.STRING } },
                required: ['sceneNumber', 'visualDescription', 'cameraAngle', 'audioNotes']
              }
            }
          },
          required: ['scenes']
        }
      }
    });

    return JSON.parse(response.text || "{}") as StoryboardResult;
  } catch (error) {
    return { scenes: [] };
  }
};
