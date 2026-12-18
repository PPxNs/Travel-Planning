import { Router } from 'express';
import { commentsService } from './comments.service.js';

export const commentsRouter = Router();

commentsRouter.post('/posts/:postId/comments', (req, res) => {
  const userId = String(req.body?.userId ?? '').trim();
  const text = String(req.body?.text ?? '').trim();

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }
  if (!text) {
    return res.status(400).json({ error: 'text is required' });
  }

  return res.status(201).json(commentsService.addComment(req.params.postId, userId, text));
});

commentsRouter.get('/posts/:postId/comments', (req, res) => {
  return res.json({
    postId: req.params.postId,
    comments: commentsService.listComments(req.params.postId),
  });
});