import { GoogleGenAI } from "@google/genai";
import { Tone } from "../types";

// Access process.env safely to prevent crashes if polyfill is missing
const API_KEY = (typeof process !== 'undefined' && process.env && process.env.API_KEY) || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are an expert editor and professional ghostwriter. Your task is to rewrite the provided text to sound completely natural, human, and engaging. 
You must eliminate robotic phrasing, repetitive sentence structures, and overly formal "AI-sounding" patterns.
Use idioms, varied sentence lengths, and natural transitions appropriate for the requested tone.
Do not change the underlying meaning or facts of the text, but purely the style and flow.
Do not add conversational filler before or after the rewrite (e.g., "Here is the rewritten text:"). Just provide the rewritten text itself.
`;

export const humanizeText = async (text: string, tone: Tone): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is configured in your deployment.");
  }

  try {
    const prompt = `
      Tone: ${tone}
      
      Original Text:
      ${text}
      
      Rewrite the text above to be more human-like.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8, // Slightly higher creativity for "human" variance
      },
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};