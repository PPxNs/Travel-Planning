"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.likesRouter = void 0;
const express_1 = require("express");
const likes_service_js_1 = require("./likes.service.js");
exports.likesRouter = (0, express_1.Router)();
// POST /api/community/posts/:postId/likes
exports.likesRouter.post('/posts/:postId/likes', (req, res) => {
    const userId = String(req.body?.userId ?? '');
    if (!userId) {
        return res.status(400).json({ error: 'userId is required' });
    }
    const result = likes_service_js_1.likesService.toggle(req.params.postId, userId);
    return res.json(result);
});
// GET /api/community/posts/:postId/likes?userId=u1
exports.likesRouter.get('/posts/:postId/likes', (req, res) => {
    const userId = typeof req.query.userId === 'string' ? req.query.userId : undefined;
    return res.json(likes_service_js_1.likesService.getSummary(req.params.postId, userId));
});
//# sourceMappingURL=likes.routes.js.map