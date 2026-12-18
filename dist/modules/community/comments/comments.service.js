"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentsService = void 0;
class CommentsService {
    commentsByPost = new Map();
    sequence = 0;
    addComment(postId, userId, text) {
        this.sequence += 1;
        const item = {
            id: `c_${this.sequence}`,
            postId,
            userId,
            text: text.trim(),
            createdAt: new Date().toISOString(),
        };
        const list = this.commentsByPost.get(postId) ?? [];
        list.push(item);
        this.commentsByPost.set(postId, list);
        return item;
    }
    listComments(postId) {
        return [...(this.commentsByPost.get(postId) ?? [])];
    }
}
exports.commentsService = new CommentsService();
//# sourceMappingURL=comments.service.js.map