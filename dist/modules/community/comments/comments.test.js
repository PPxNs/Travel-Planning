"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const strict_1 = __importDefault(require("node:assert/strict"));
const comments_service_js_1 = require("./comments.service.js");
(0, node_test_1.describe)('commentsService', () => {
    (0, node_test_1.it)('adds trimmed comments and lists them in order', () => {
        const postId = 'post_comment_1';
        const c1 = comments_service_js_1.commentsService.addComment(postId, 'u1', '  ยอดเยี่ยม  ');
        const c2 = comments_service_js_1.commentsService.addComment(postId, 'u2', 'เห็นด้วยครับ');
        strict_1.default.equal(c1.text, 'ยอดเยี่ยม');
        strict_1.default.equal(c1.postId, postId);
        strict_1.default.ok(c1.id.startsWith('c_'));
        strict_1.default.ok(c1.createdAt.length > 0);
        const list = comments_service_js_1.commentsService.listComments(postId);
        strict_1.default.equal(list.length, 2);
        strict_1.default.equal(list[0].id, c1.id);
        strict_1.default.equal(list[1].text, 'เห็นด้วยครับ');
    });
    (0, node_test_1.it)('returns an isolated copy when listing comments', () => {
        const postId = 'post_comment_2';
        comments_service_js_1.commentsService.addComment(postId, 'u1', 'คอมเมนต์แรก');
        const list = comments_service_js_1.commentsService.listComments(postId);
        list.pop();
        strict_1.default.equal(comments_service_js_1.commentsService.listComments(postId).length, 1);
    });
});
//# sourceMappingURL=comments.test.js.map