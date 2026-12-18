"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.likesService = exports.LikesService = void 0;
class LikesService {
    likesByPost = new Map();
    toggle(postId, userId) {
        let users = this.likesByPost.get(postId);
        if (!users) {
            users = new Set();
            this.likesByPost.set(postId, users);
        }
        let active;
        if (users.has(userId)) {
            users.delete(userId);
            active = false;
        }
        else {
            users.add(userId);
            active = true;
        }
        return {
            postId,
            userId,
            active,
            count: users.size,
        };
    }
    getSummary(postId, userId) {
        const users = this.likesByPost.get(postId);
        return {
            postId,
            count: users ? users.size : 0,
            likedByMe: userId && users ? users.has(userId) : false,
        };
    }
}
exports.LikesService = LikesService;
exports.likesService = new LikesService();
//# sourceMappingURL=likes.service.js.map