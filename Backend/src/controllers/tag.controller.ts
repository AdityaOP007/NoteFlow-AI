// src/controllers/tag.controller.ts
import { Response } from 'express';
import prisma from '../config/db';
import { catchAsync, sendSuccess, AppError } from '../utils/shared';
import { AuthRequest } from '../auth/auth.shared';

export const createTag = catchAsync(async (req: AuthRequest, res: Response) => {
  const { name, color } = req.body;
  const userId = req.user.id;

  const tag = await (prisma as any).tag.create({
    data: { name, color, userId }
  });

  sendSuccess(res, tag, 'Tag created successfully', 201);
});

export const getTags = catchAsync(async (req: AuthRequest, res: Response) => {
  const userId = req.user.id;
  const tags = await (prisma as any).tag.findMany({
    where: { userId },
    orderBy: { name: 'asc' }
  });

  sendSuccess(res, tags);
});

export const deleteTag = catchAsync(async (req: AuthRequest, res: Response, next: any) => {
  const { id } = req.params;
  const userId = req.user.id;

  const tag = await (prisma as any).tag.findFirst({ where: { id, userId } });
  if (!tag) return next(new AppError('Tag not found', 404));

  await (prisma as any).tag.delete({ where: { id } });

  sendSuccess(res, null, 'Tag deleted successfully');
});
