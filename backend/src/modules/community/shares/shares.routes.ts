import { Router } from 'express';
import { sharesService } from './shares.service.js';

export const sharesRouter = Router();

sharesRouter.post('/posts/:postId/shares', (req, res) => {
  const userId = String(req.body?.userId ?? '').trim();
  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  const channel = typeof req.body?.channel === 'string' ? req.body.channel : 'copy_link';
  return res.status(201).json(sharesService.recordShare(req.params.postId, userId, channel));
});

sharesRouter.get('/posts/:postId/shares', (req, res) => {
  return res.json(sharesService.getShareSummary(req.params.postId));
});