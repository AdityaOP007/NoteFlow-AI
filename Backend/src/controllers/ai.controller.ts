// src/services/ai.service.ts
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

// src/controllers/ai.controller.ts
import { Response } from 'express';
import prisma from '../config/db';
import { catchAsync, sendSuccess, AppError } from '../utils/shared';
import { AuthRequest } from '../auth/auth.shared';
import * as aiService from '../services/ai.service';

export const summarizeNote = catchAsync(async (req: AuthRequest, res: Response, next: any) => {
  const { noteId } = req.params;
  const userId = req.user.id;

  const note = await (prisma as any).note.findFirst({ where: { id: noteId, userId } });
  if (!note) return next(new AppError('Note not found', 404));

  const summary = await aiService.generateSummary(note.content);
  
  await (prisma as any).note.update({
    where: { id: noteId },
    data: { summary }
  });

  await (prisma as any).aIUsageLog.create({
    data: { userId, action: 'summary' }
  });

  sendSuccess(res, { summary }, 'Summary generated successfully');
});

export const getActionItems = catchAsync(async (req: AuthRequest, res: Response, next: any) => {
  const { noteId } = req.params;
  const userId = req.user.id;

  const note = await (prisma as any).note.findFirst({ where: { id: noteId, userId } });
  if (!note) return next(new AppError('Note not found', 404));

  const actionItems = await aiService.extractActionItems(note.content);

  await (prisma as any).aIUsageLog.create({
    data: { userId, action: 'action-items' }
  });

  sendSuccess(res, { actionItems }, 'Action items extracted successfully');
});
