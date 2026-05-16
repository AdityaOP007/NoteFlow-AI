import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from '../config/db';

const genAI = new GoogleGenerativeAI(config.geminiApiKey);

export const generateSummary = async (content: string) => {
  if (!config.geminiApiKey) return "AI Summary placeholder (Add Gemini API Key to .env)";
  
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const prompt = `Summarize the following note content in a concise way (max 3 sentences):\n\n${content}`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

export const extractActionItems = async (content: string) => {
  if (!config.geminiApiKey) return ["Task 1", "Task 2"];
  
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const prompt = `Extract a list of actionable tasks from the following note content. Return only the tasks separated by newlines:\n\n${content}`;
  
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text().split('\n').filter(t => t.trim() !== '');
};
