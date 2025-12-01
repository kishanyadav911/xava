import { GoogleGenAI } from "@google/genai";
import { Game } from '../types';

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const getGameRecommendations = async (
  query: string,
  availableGames: Game[]
): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I cannot access my brain right now (API Key missing). Please explore the catalog manually!";
  }

  const gamesContext = availableGames.map(g => 
    `- ${g.title} (${g.genre}, $${g.price}/week): ${g.description}`
  ).join('\n');

  const prompt = `
    You are an enthusiastic AI gaming assistant for a digital game rental shop called "PS-Rent".
    
    Here is our current catalog of available games:
    ${gamesContext}

    The user asks: "${query}"

    Please recommend 1-3 games from our catalog that match their request. 
    Explain why they are a good fit. 
    Be brief, friendly, and use gaming terminology where appropriate. 
    If the user asks about something we don't have, politely suggest the closest alternative we do have.
    Do not mention games that are not in the list above.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "I couldn't find a specific recommendation, but all our games are great!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the gaming network right now. Try searching by genre!";
  }
};
