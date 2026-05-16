// src/controllers/analytics.controller.ts
import { Response } from 'express';
import prisma from '../config/db';
import { catchAsync, sendSuccess } from '../utils/shared';
import { AuthRequest } from '../auth/auth.shared';

export const getOverview = catchAsync(async (req: AuthRequest, res: Response) => {
  const userId = req.user.id;

  const [noteCount, favoriteCount, archivedCount, tagCount] = await Promise.all([
    (prisma as any).note.count({ where: { userId, isArchived: false } }),
    (prisma as any).note.count({ where: { userId, isFavorite: true } }),
    (prisma as any).note.count({ where: { userId, isArchived: true } }),
    (prisma as any).tag.count({ where: { userId } }),
  ]);

  sendSuccess(res, {
    noteCount,
    favoriteCount,
    archivedCount,
    tagCount,
  });
});

export const getTagUsage = catchAsync(async (req: AuthRequest, res: Response) => {
  const userId = req.user.id;

  const tags = await (prisma as any).tag.findMany({
    where: { userId },
    include: {
      _count: {
        select: { notes: true }
      }
    }
  });

  const usage = tags.map((t: any) => ({
    id: t.id,
    name: t.name,
    count: t._count.notes,
    color: t.color
  })).sort((a: any, b: any) => b.count - a.count);

  sendSuccess(res, usage);
});

export const getAiUsage = catchAsync(async (req: AuthRequest, res: Response) => {
  const userId = req.user.id;

  const logs = await (prisma as any).aIUsageLog.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 50
  });

  sendSuccess(res, logs);
});
