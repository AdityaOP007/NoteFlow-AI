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
