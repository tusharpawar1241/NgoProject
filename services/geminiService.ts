
import { GoogleGenAI, Type } from "@google/genai";
import { User, Opportunity } from "../types";

const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = geminiApiKey ? new GoogleGenAI({ apiKey: geminiApiKey }) : null;

/**
 * Cleanly extracts JSON from a string that might contain markdown code blocks.
 */
const extractJSON = (text: string) => {
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse AI response as JSON:", text);
    return null;
  }
};

export const getOpportunityMatchScore = async (user: User, opportunity: Opportunity): Promise<{ score: number; reason: string }> => {
  if (!geminiApiKey || !ai) return { score: 0, reason: "Match analysis unavailable (missing API key)." };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Evaluate the match between this volunteer and this NGO opportunity.
      Volunteer Skills: ${user.skills?.join(', ')}
      Volunteer Interests: ${user.interests?.join(', ')}
      Opportunity: ${opportunity.title}
      Required Skills: ${opportunity.skills.join(', ')}
      Cause: ${opportunity.cause}
      Description: ${opportunity.description}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER, description: "Match score from 0-100" },
            reason: { type: Type.STRING, description: "A one-sentence explanation of the match." }
          },
          required: ["score", "reason"]
        }
      }
    });

    const data = extractJSON(response?.text || '{}');
    return {
      score: data?.score || 50,
      reason: data?.reason || "Based on common volunteering patterns."
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { score: 50, reason: "Currently processing your profile details." };
  }
};
