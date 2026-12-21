import { Router } from 'express';
import { requireLogin } from '../../login/auth.middleware.js';
import { repostsService } from './reposts.service.js';

export const repostsRouter = Router();

function isEmptyBody(body: unknown): boolean {
  return !body || typeof body !== 'object' || Object.keys(body).length === 0;
}

repostsRouter.post('/posts/:postId/reposts', requireLogin, (req, res) => {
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
  return res.json(repostsService.toggleRepost(postId, req.user.id));
});

repostsRouter.get('/posts/:postId/reposts', (req, res) => {
  if (typeof req.query.userId === 'string' && !req.query.userId.trim()) {
    return res.status(400).json({ error: 'userId is required' });
  }
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  const queryUserId = typeof req.query.userId === 'string' ? req.query.userId : undefined;
  const userId = req.user?.id ?? queryUserId;
  return res.json(repostsService.getRepostStatus(postId, userId));
});