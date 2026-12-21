import { Router } from 'express';
import { requireLogin } from '../../login/auth.middleware.js';
import { sharesService } from './shares.service.js';

export const sharesRouter = Router();

function isEmptyBody(body: unknown): boolean {
  return !body || typeof body !== 'object' || Object.keys(body).length === 0;
}

sharesRouter.post('/posts/:postId/shares', requireLogin, (req, res) => {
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
  const channel = typeof req.body?.channel === 'string' ? req.body.channel.trim() : 'copy_link';
  if (!channel) {
    return res.status(400).json({ error: 'channel is required' });
  }
  return res.status(201).json(sharesService.recordShare(postId, req.user.id, channel));
});

sharesRouter.get('/posts/:postId/shares', (req, res) => {
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  return res.json(sharesService.getShareSummary(postId));
});