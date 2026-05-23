
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Roadmap } from "../types";

export const generateRoadmap = async (profile: UserProfile): Promise<Roadmap> => {
  // Obtain the API key with a safety check to avoid evaluation-time ReferenceErrors
  const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : '';
  
  if (!apiKey) {
    throw new Error("API Key is missing from the environment. Please ensure the API_KEY environment variable is set.");
  }

  // Use the key to initialize the GenAI client
  const ai = new GoogleGenAI({ apiKey });
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    Generate a highly detailed, realistic, yet ambitious 12-month business roadmap to reach $1,000,000 in revenue.
    The user profile is:
    - Interests: ${profile.interests.join(', ')}
    - Talents: ${profile.talents.join(', ')}
    - Strengths: ${profile.strengths.join(', ')}
    - Weaknesses: ${profile.weaknesses.join(', ')}
    - Current Situation: ${profile.currentSituation}
    - Goal: ${profile.goals}
    - Background/Barriers: ${profile.backgroundConsiderations}

    CRITICAL CONTEXT:
    1. The user may have a criminal record (felon-friendly). Focus on business models where background checks are not a barrier (Service-based, Digital Products, E-commerce, Skilled Trades, Consulting).
    2. Be specific about the LEGAL and REGULATORY path for someone with a background.
    3. The plan must scale to $1M in one year. This requires high-leverage activities.
    4. Provide a month-by-month breakdown and a daily action plan.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: "You are an elite business strategist and legal advisor specializing in high-growth entrepreneurship for individuals with significant life challenges and criminal records. You provide actionable, no-nonsense advice to help them build legitimate, million-dollar legacies.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          businessName: { type: Type.STRING },
          concept: { type: Type.STRING },
          whyThisWorks: { type: Type.STRING },
          legalStrategy: { type: Type.STRING },
          riskAssessment: { type: Type.STRING },
          felonFriendlyAdvice: { type: Type.STRING },
          milestones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                month: { type: Type.INTEGER },
                title: { type: Type.STRING },
                revenueTarget: { type: Type.NUMBER },
                keyActivities: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["month", "title", "revenueTarget", "keyActivities"]
            }
          },
          dailyActionPlan: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                task: { type: Type.STRING },
                category: { type: Type.STRING }
              },
              required: ["id", "task", "category"]
            }
          }
        },
        required: ["businessName", "concept", "whyThisWorks", "legalStrategy", "milestones", "dailyActionPlan", "riskAssessment", "felonFriendlyAdvice"]
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from AI");
  }

  return JSON.parse(text);
};
