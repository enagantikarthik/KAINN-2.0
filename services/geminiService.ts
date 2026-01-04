
import { GoogleGenAI, Type } from "@google/genai";
import { KAIN_PERSONA } from "../constants";
import { EmotionAnalysis, FlowSuggestion } from "../types";

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getChatResponse(userMessage: string, chatHistory: { role: 'user' | 'model', parts: { text: string }[] }[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            ...chatHistory,
            { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: KAIN_PERSONA,
          temperature: 0.7,
        },
      });

      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm having a little trouble connecting right now, but I'm still here for you. Take a deep breath with me while I try to reconnect.";
    }
  }

  async analyzeEmotion(userInput: string): Promise<EmotionAnalysis | null> {
    try {
      const prompt = `Analyze the user's mood from this input: [${userInput}]`;
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          systemInstruction: `You are an emotion analyzer for KAIN app. Output ONLY in JSON format.
          Schema:
          {
            "main_moods": string[],
            "valence": number,  // from -1 (very negative) to +1 (positive)
            "energy": number,   // 0-10
            "summary": string   // Short one-sentence summary
          }`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              main_moods: { type: Type.ARRAY, items: { type: Type.STRING } },
              valence: { type: Type.NUMBER },
              energy: { type: Type.NUMBER },
              summary: { type: Type.STRING },
            },
            required: ["main_moods", "valence", "energy", "summary"],
          }
        }
      });

      const text = response.text;
      if (!text) return null;
      return JSON.parse(text) as EmotionAnalysis;
    } catch (error) {
      console.error("Analysis Error:", error);
      return null;
    }
  }

  async getFlowSuggestions(moodInfo: string, taskList: string): Promise<FlowSuggestion | null> {
    try {
      const prompt = `User mood: ${moodInfo}\nCurrent tasks: ${taskList}`;
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        config: {
          systemInstruction: `You are KAIN's Flow Engine. Based on user's current mood and optional tasks list, suggest exactly 3 things:
          1. Main task (most important, 30-60 min)
          2. Micro-task (quick 5-15 min win to build momentum)
          3. Mood-fix (small emotional support action like breathing, walk, etc.)
          Keep suggestions realistic, gentle, and encouraging. Output ONLY JSON.`,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              main_task: { type: Type.STRING },
              micro_task: { type: Type.STRING },
              mood_fix: { type: Type.STRING },
              why: { type: Type.STRING },
            },
            required: ["main_task", "micro_task", "mood_fix", "why"],
          }
        }
      });

      const text = response.text;
      if (!text) return null;
      return JSON.parse(text) as FlowSuggestion;
    } catch (error) {
      console.error("Flow Engine Error:", error);
      return null;
    }
  }
}

export const geminiService = new GeminiService();
