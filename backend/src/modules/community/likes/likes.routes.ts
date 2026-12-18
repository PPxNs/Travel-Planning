import { Router } from 'express';
import { likesService } from './likes.service.js';

export const likesRouter = Router();

// POST /api/community/posts/:postId/likes
likesRouter.post('/posts/:postId/likes', (req, res) => {
  const userId = String(req.body?.userId ?? '');
  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  const result = likesService.toggle(req.params.postId, userId);
  return res.json(result);
});

// GET /api/community/posts/:postId/likes?userId=u1
likesRouter.get('/posts/:postId/likes', (req, res) => {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : undefined;
  return res.json(likesService.getSummary(req.params.postId, userId));
});