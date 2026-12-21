import { Router } from 'express';
import { requireLogin } from '../../login/auth.middleware.js';
import { commentsService } from './comments.service.js';

export const commentsRouter = Router();

commentsRouter.post('/posts/:postId/comments', requireLogin, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  const text = String(req.body?.text ?? '').trim();
  if (!text) {
    return res.status(400).json({ error: 'text is required' });
  }
  return res.status(201).json(commentsService.addComment(postId, req.user.id, text));
});

commentsRouter.get('/posts/:postId/comments', (req, res) => {
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  return res.json({
    postId,
    comments: commentsService.listComments(postId),
  });
});