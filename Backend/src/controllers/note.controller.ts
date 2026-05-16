// src/validators/note.validator.ts
import { z } from 'zod';

export const createNoteSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    content: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const updateNoteSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    content: z.string().optional(),
    isArchived: z.boolean().optional(),
    isFavorite: z.boolean().optional(),
    isPublic: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

// src/controllers/note.controller.ts
import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { catchAsync, sendSuccess, AppError } from '../utils/shared';
import { AuthRequest } from '../auth/auth.shared';

export const createNote = catchAsync(async (req: AuthRequest, res: Response) => {
  const { title, content, tags } = req.body;
  const userId = req.user.id;

  const note = await (prisma as any).note.create({
    data: {
      title,
      content: content || '',
      userId,
      tags: tags ? {
        create: tags.map((tagId: string) => ({
          tag: { connect: { id: tagId } }
        }))
      } : undefined
    },
    include: {
      tags: { include: { tag: true } }
    }
  });

  sendSuccess(res, note, 'Note created successfully', 201);
});

export const getNotes = catchAsync(async (req: AuthRequest, res: Response) => {
  const userId = req.user.id;
  const { archived, favorite, q, page = 1, limit = 10 } = req.query;

  const where: any = {
    userId,
    isArchived: archived === 'true',
  };

  if (favorite === 'true') where.isFavorite = true;
  if (q) {
    where.OR = [
      { title: { contains: q as string, mode: 'insensitive' } },
      { content: { contains: q as string, mode: 'insensitive' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [notes, total] = await Promise.all([
    (prisma as any).note.findMany({
      where,
      skip,
      take: Number(limit),
      orderBy: { updatedAt: 'desc' },
      include: { tags: { include: { tag: true } } }
    }),
    (prisma as any).note.count({ where })
  ]);

  sendSuccess(res, { notes, total, page: Number(page), limit: Number(limit) });
});

export const getNote = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const userId = req.user.id;

  const note = await (prisma as any).note.findFirst({
    where: { id, userId },
    include: { tags: { include: { tag: true } } }
  });

  if (!note) return next(new AppError('Note not found', 404));

  sendSuccess(res, note);
});

export const updateNote = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const userId = req.user.id;
  const data = req.body;

  const note = await (prisma as any).note.findFirst({ where: { id, userId } });
  if (!note) return next(new AppError('Note not found', 404));

  const updatedNote = await (prisma as any).note.update({
    where: { id },
    data,
    include: { tags: { include: { tag: true } } }
  });

  sendSuccess(res, updatedNote, 'Note updated successfully');
});

export const deleteNote = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const userId = req.user.id;

  const note = await (prisma as any).note.findFirst({ where: { id, userId } });
  if (!note) return next(new AppError('Note not found', 404));

  await (prisma as any).note.delete({ where: { id } });

  sendSuccess(res, null, 'Note deleted successfully');
});
