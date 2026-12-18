"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookmarksService = void 0;
class BookmarksService {
    postBookmarkers = new Map();
    getOrCreateSet(postId) {
        let users = this.postBookmarkers.get(postId);
        if (!users) {
            users = new Set();
            this.postBookmarkers.set(postId, users);
        }
        return users;
    }
    toggleBookmark(postId, userId) {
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
    getBookmarkStatus(postId, userId = '') {
        const users = this.getOrCreateSet(postId);
        return {
            postId,
            userId,
            active: userId ? users.has(userId) : false,
            count: users.size,
        };
    }
}
exports.bookmarksService = new BookmarksService();
//# sourceMappingURL=bookmarks.service.js.map