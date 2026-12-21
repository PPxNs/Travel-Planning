import { Router } from 'express';
import { requireLogin } from '../../login/auth.middleware.js';
import { likesService } from './likes.service.js';

export const likesRouter = Router();

function isEmptyBody(body: unknown): boolean {
  return !body || typeof body !== 'object' || Object.keys(body).length === 0;
}

// POST /api/community/posts/:postId/likes
likesRouter.post('/posts/:postId/likes', requireLogin, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  if (isEmptyBody(req.body)) {
    return res.status(400).json({ error: 'request body is required' });
  }
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  return res.json(likesService.toggle(postId, req.user.id));
});

// GET /api/community/posts/:postId/likes?userId=u1
likesRouter.get('/posts/:postId/likes', (req, res) => {
  if (typeof req.query.userId === 'string' && !req.query.userId.trim()) {
    return res.status(400).json({ error: 'userId is required' });
  }
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  const queryUserId = typeof req.query.userId === 'string' ? req.query.userId : undefined;
  const userId = req.user?.id ?? queryUserId;
  return res.json(likesService.getSummary(postId, userId));
});