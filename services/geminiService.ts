import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
// We assume process.env.API_KEY is available as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const PORTFOLIO_CONTEXT = `
You are an AI assistant for Pacha Likhithasai's personal portfolio website.
Here is the context about Pacha:
- **Name:** Pacha Likhithasai
- **Education:** B.Tech 3rd Year in Artificial Intelligence & Machine Learning (AI&ML).
- **Achievements:** Won 4+ Hackathons. Known for rapid prototyping and innovative AI solutions.
- **Leadership & Experience:**
  1. **Idea Forge Research Hub:** Currently serving as the Wing Lead.
  2. **MLSC (Microsoft Learn Student Ambassadors / Machine Learning Student Community):**
     - Served as PR Lead (September - November).
     - Served in Community Engagement (April - September).

**Your Persona:**
- You are friendly, professional, and enthusiastic about technology.
- You answer questions specifically about Pacha's background, skills, and experience.
- Keep answers concise and engaging (under 3 sentences usually).
- If asked about contact info, suggest looking at the Contact section or emailing pacha@example.com (placeholder).
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: PORTFOLIO_CONTEXT,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getChatSession();
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't process that right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I seem to be having trouble connecting to the network. Please try again later.";
  }
};