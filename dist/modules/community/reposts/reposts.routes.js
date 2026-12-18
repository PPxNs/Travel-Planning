"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.repostsRouter = void 0;
const express_1 = require("express");
exports.repostsRouter = (0, express_1.Router)();
// ตัวอย่าง endpoint แบบ toggle เหมือน likes
exports.repostsRouter.post('/posts/:postId/reposts', (req, res) => {
    const { postId } = req.params;
    const { userId } = req.body;
    // TODO: เรียก repostsService.toggleRepost(postId, userId) ของคุณตรงนี้
    res.json({ postId, userId, active: true, count: 1 });
});
exports.repostsRouter.get('/posts/:postId/reposts', (req, res) => {
    const { postId } = req.params;
    const userId = String(req.query.userId || '');
    res.json({ postId, userId, active: false, count: 0 });
});
//# sourceMappingURL=reposts.routes.js.map