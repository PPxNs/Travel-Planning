"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookmarksRouter = void 0;
const express_1 = require("express");
exports.bookmarksRouter = (0, express_1.Router)();
exports.bookmarksRouter.post('/posts/:postId/bookmarks', (req, res) => {
    const { postId } = req.params;
    const { userId } = req.body;
    // TODO: เรียก bookmarksService.toggleBookmark(postId, userId) ของคุณตรงนี้
    res.json({ postId, userId, active: true, count: 1 });
});
exports.bookmarksRouter.get('/posts/:postId/bookmarks', (req, res) => {
    const { postId } = req.params;
    const userId = String(req.query.userId || '');
    res.json({ postId, userId, active: false, count: 0 });
});
//# sourceMappingURL=bookmarks.routes.js.map