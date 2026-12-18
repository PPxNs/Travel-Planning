"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentsRouter = void 0;
const express_1 = require("express");
exports.commentsRouter = (0, express_1.Router)();
exports.commentsRouter.post('/posts/:postId/comments', (req, res) => {
    const { postId } = req.params;
    const { userId, text } = req.body;
    // TODO: เรียก commentsService.addComment(postId, userId, text) ของคุณตรงนี้
    res.status(201).json({
        id: 'c1',
        postId,
        userId,
        text,
        createdAt: new Date().toISOString(),
    });
});
exports.commentsRouter.get('/posts/:postId/comments', (req, res) => {
    const { postId } = req.params;
    res.json({ postId, comments: [] });
});
//# sourceMappingURL=comments.routes.js.map