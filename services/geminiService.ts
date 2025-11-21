import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure your environment handles this safely
const ai = new GoogleGenAI({ apiKey });

export const getAIPropertyAdvice = async (userQuery: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are an expert luxury real estate consultant for ESTATYQ. 
    Your tone is professional, concise, and helpful. 
    Analyze the user's request and suggest what kind of property they should look for (e.g., square footage, location type, amenities) based on current market trends for high-end real estate.
    Keep the response under 100 words.`;

    const response = await ai.models.generateContent({
      model,
      contents: userQuery,
      config: {
        systemInstruction,
      }
    });

    return response.text || "Unable to generate advice at this moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Вибачте, наразі наш AI консультант недоступний. Спробуйте пізніше.";
  }
};