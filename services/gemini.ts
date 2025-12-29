
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from "../types";

export const getGeminiResponse = async (history: Message[], prompt: string): Promise<string> => {
  try {
    // Correct initialization using process.env.API_KEY as a direct named parameter
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are the AI personal assistant for 'Neo', a senior software engineer and creative designer. 
        Your goal is to answer questions about Neo's portfolio, skills (React, TypeScript, UI/UX), and experience.
        Keep responses professional, concise, and helpful. If asked about things you don't know, suggest they contact Neo directly via the contact form.
        Always answer in Korean if the user asks in Korean, otherwise use English.`,
      },
    });

    // We don't use history in this simple example to avoid complex session management for a demo, 
    // but we send the current message.
    const response: GenerateContentResponse = await chat.sendMessage({ message: prompt });
    // Use .text property instead of .text() method
    return response.text || "죄송합니다. 응답을 생성하는 중에 문제가 발생했습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 서비스에 연결할 수 없습니다. 나중에 다시 시도해주세요.";
  }
};

export const getDailyQuote = async (): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "오늘의 개발자나 디자이너를 위한 짧고 영감을 주는 명언 한 문장을 한국어로 생성해줘. (출처 포함)",
    });
    // Use .text property instead of .text() method
    return response.text || "내일의 당신은 오늘의 노력으로 만들어집니다.";
  } catch (error) {
    return "코드는 시와 같습니다. 간결하고 아름다워야 합니다.";
  }
};
