"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sharesRouter = void 0;
const express_1 = require("express");
exports.sharesRouter = (0, express_1.Router)();
exports.sharesRouter.post('/posts/:postId/shares', (req, res) => {
    const { postId } = req.params;
    const { userId, channel } = req.body;
    // TODO: เรียก sharesService.recordShare(postId, userId, channel) ของคุณตรงนี้
    res.status(201).json({
        postId,
        userId,
        channel: channel || 'copy_link',
        count: 1,
    });
});
exports.sharesRouter.get('/posts/:postId/shares', (req, res) => {
    const { postId } = req.params;
    res.json({ postId, count: 0 });
});
//# sourceMappingURL=shares.routes.js.map