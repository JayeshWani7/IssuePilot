import { GoogleGenAI } from "@google/genai";

export interface IssueAnalysis {
  summary: string;
  skills: string[];
  difficulty: string;
  estimatedLearningTime: string;
  officialDocs: string[];
  learningResources: string[];
  implementationTips: string[];
}

let aiInstance: GoogleGenAI | null = null;

function getAiClient() {
  if (!aiInstance) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Missing GEMINI_API_KEY environment variable.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }
  return aiInstance;
}

const responseSchema = {
  type: "OBJECT",
  properties: {
    summary: {
      type: "STRING",
      description: "A brief, clear summary of what the issue requires (e.g. Implement Redis caching for session storage).",
    },
    skills: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "Main skills or concepts needed (e.g. Redis, Caching, Node.js).",
    },
    difficulty: {
      type: "STRING",
      description: "Difficulty estimation (e.g. Beginner, Intermediate, Advanced).",
    },
    estimatedLearningTime: {
      type: "STRING",
      description: "Estimated learning time (e.g. 2-4 hours, 1 day).",
    },
    officialDocs: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "High quality links or names of official documentation (e.g. Redis Documentation, Node Redis Client).",
    },
    learningResources: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "Free and high quality courses, tutorials, or guides (e.g. Redis Crash Course, Redis with Node.js Tutorial).",
    },
    implementationTips: {
      type: "ARRAY",
      items: { type: "STRING" },
      description: "Practical steps or tips to implement the feature.",
    },
  },
  required: [
    "summary",
    "skills",
    "difficulty",
    "estimatedLearningTime",
    "officialDocs",
    "learningResources",
    "implementationTips",
  ],
};

/**
 * Analyzes a GitHub issue's title and description using Gemini 2.5 Flash.
 * Enforces structured JSON output matching the specification.
 */
export async function analyzeIssue(title: string, body: string): Promise<IssueAnalysis> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY environment variable.");
  }

  const prompt = `Analyze this GitHub issue and return JSON:

{
"summary": "",
"skills": [],
"difficulty": "",
"estimatedLearningTime": "",
"officialDocs": [],
"learningResources": [],
"implementationTips": []
}

Issue Title:
${title}

Issue Body:
${body || "(No description provided)"}`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (!response.text) {
      throw new Error("Empty response from Gemini API.");
    }

    const data: IssueAnalysis = JSON.parse(response.text);
    return data;
  } catch (error) {
    console.error("Error analyzing issue with Gemini:", error);
    throw error;
  }
}
