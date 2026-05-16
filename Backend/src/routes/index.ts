// src/routes/index.ts
import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import * as noteController from '../controllers/note.controller';
import * as tagController from '../controllers/tag.controller';
import * as aiController from '../controllers/ai.controller';
import * as analyticsController from '../controllers/analytics.controller';
import { protect } from '../auth/auth.shared';
import { validate } from '../middleware/core';
import { signupSchema, loginSchema } from '../auth/auth.shared';
import { createNoteSchema, updateNoteSchema } from '../controllers/note.controller';

const router = Router();

// Auth Routes
router.post('/auth/signup', validate(signupSchema as any), authController.signup);
router.post('/auth/login', validate(loginSchema as any), authController.login);
router.post('/auth/logout', authController.logout);
router.get('/auth/me', protect, authController.getMe);

// Note Routes
router.get('/notes', protect, noteController.getNotes);
router.post('/notes', protect, validate(createNoteSchema as any), noteController.createNote);
router.get('/notes/:id', protect, noteController.getNote);
router.patch('/notes/:id', protect, validate(updateNoteSchema as any), noteController.updateNote);
router.delete('/notes/:id', protect, noteController.deleteNote);

// Tag Routes
router.get('/tags', protect, tagController.getTags);
router.post('/tags', protect, tagController.createTag);
router.delete('/tags/:id', protect, tagController.deleteTag);

// AI Routes
router.post('/ai/summary/:noteId', protect, aiController.summarizeNote);
router.post('/ai/action-items/:noteId', protect, aiController.getActionItems);

// Analytics Routes
router.get('/analytics/overview', protect, analyticsController.getOverview);
router.get('/analytics/tags', protect, analyticsController.getTagUsage);
router.get('/analytics/ai-usage', protect, analyticsController.getAiUsage);

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

export default router;
