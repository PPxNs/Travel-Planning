import { Router } from 'express';
import { bookmarksService } from './bookmarks.service.js';

export const bookmarksRouter = Router();

bookmarksRouter.post('/posts/:postId/bookmarks', (req, res) => {
  const userId = String(req.body?.userId ?? '').trim();
  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }
  return res.json(bookmarksService.toggleBookmark(req.params.postId, userId));
});

bookmarksRouter.get('/posts/:postId/bookmarks', (req, res) => {
  const userId = typeof req.query.userId === 'string' ? req.query.userId : '';
  return res.json(bookmarksService.getBookmarkStatus(req.params.postId, userId));
});