"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const strict_1 = __importDefault(require("node:assert/strict"));
const likes_service_js_1 = require("./likes.service.js");
(0, node_test_1.describe)('LikesService', () => {
    (0, node_test_1.it)('toggles like on and off and updates count', () => {
        const service = new likes_service_js_1.LikesService();
        const postId = 'post_like_1';
        const userId = 'user_1';
        const first = service.toggle(postId, userId);
        strict_1.default.equal(first.active, true);
        strict_1.default.equal(first.count, 1);
        const second = service.toggle(postId, userId);
        strict_1.default.equal(second.active, false);
        strict_1.default.equal(second.count, 0);
    });
    (0, node_test_1.it)('returns current like summary for a user', () => {
        const service = new likes_service_js_1.LikesService();
        const postId = 'post_like_2';
        service.toggle(postId, 'user_a');
        const summaryA = service.getSummary(postId, 'user_a');
        strict_1.default.equal(summaryA.likedByMe, true);
        strict_1.default.equal(summaryA.count, 1);
        const summaryB = service.getSummary(postId, 'user_b');
        strict_1.default.equal(summaryB.likedByMe, false);
        strict_1.default.equal(summaryB.count, 1);
    });
});
//# sourceMappingURL=likes.test.js.map