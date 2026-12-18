import { Router } from 'express';
import { repostsService } from './reposts.service.js';

export const repostsRouter = Router();

repostsRouter.post('/posts/:postId/reposts', (req, res) => {
  const userId = String(req.body?.userId ?? '').trim();
  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  return res.json(repostsService.toggleRepost(req.params.postId, userId));
});

repostsRouter.get('/posts/:postId/reposts', (req, res) => {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : '';
  return res.json(repostsService.getRepostStatus(req.params.postId, userId));
});