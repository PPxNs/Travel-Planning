"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const strict_1 = __importDefault(require("node:assert/strict"));
const bookmarks_service_js_1 = require("./bookmarks.service.js");
(0, node_test_1.describe)('bookmarksService', () => {
    (0, node_test_1.it)('toggles bookmarks on and off per user', () => {
        const postId = 'post_bm_1';
        const on = bookmarks_service_js_1.bookmarksService.toggleBookmark(postId, 'u1');
        strict_1.default.equal(on.active, true);
        strict_1.default.equal(on.count, 1);
        const status = bookmarks_service_js_1.bookmarksService.getBookmarkStatus(postId, 'u1');
        strict_1.default.equal(status.active, true);
        const off = bookmarks_service_js_1.bookmarksService.toggleBookmark(postId, 'u1');
        strict_1.default.equal(off.active, false);
        strict_1.default.equal(off.count, 0);
    });
});
//# sourceMappingURL=bookmarks.test.js.map