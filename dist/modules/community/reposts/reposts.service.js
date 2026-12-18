"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.repostsService = void 0;
class RepostsService {
    postReposters = new Map();
    getOrCreateSet(postId) {
        let users = this.postReposters.get(postId);
        if (!users) {
            users = new Set();
            this.postReposters.set(postId, users);
        }
        return users;
    }
    toggleRepost(postId, userId) {
        const users = this.getOrCreateSet(postId);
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
    getRepostStatus(postId, userId = '') {
        const users = this.getOrCreateSet(postId);
        return {
            postId,
            userId,
            active: userId ? users.has(userId) : false,
            count: users.size,
        };
    }
}
exports.repostsService = new RepostsService();
//# sourceMappingURL=reposts.service.js.map