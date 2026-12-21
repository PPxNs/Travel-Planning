import { Router } from 'express';
import { requireLogin } from '../../login/auth.middleware.js';
import { bookmarksService } from './bookmarks.service.js';

export const bookmarksRouter = Router();

bookmarksRouter.post('/posts/:postId/bookmarks', requireLogin, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  return res.json(bookmarksService.toggleBookmark(postId, req.user.id));
});

bookmarksRouter.get('/posts/:postId/bookmarks', requireLogin, (req, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  if (typeof req.query.userId === 'string' && !req.query.userId.trim()) {
    return res.status(400).json({ error: 'userId is required' });
  }
  const postId = String(req.params.postId).trim();
  if (!postId) {
    return res.status(400).json({ error: 'postId is required' });
  }
  return res.json(bookmarksService.getBookmarkStatus(postId, req.user.id));
});