"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const strict_1 = __importDefault(require("node:assert/strict"));
const shares_service_js_1 = require("./shares.service.js");
(0, node_test_1.describe)('sharesService', () => {
    (0, node_test_1.it)('records shares, defaults blank channel to copy_link, and summarizes by channel', () => {
        const postId = 'post_share_1';
        const s1 = shares_service_js_1.sharesService.recordShare(postId, 'u1', '   ');
        const s2 = shares_service_js_1.sharesService.recordShare(postId, 'u2', 'line');
        const s3 = shares_service_js_1.sharesService.recordShare(postId, 'u1', 'copy_link');
        strict_1.default.equal(s1.channel, 'copy_link');
        strict_1.default.equal(s3.count, 3);
        const summary = shares_service_js_1.sharesService.getShareSummary(postId);
        strict_1.default.equal(summary.count, 3);
        strict_1.default.equal(summary.byChannel.copy_link, 2);
        strict_1.default.equal(summary.byChannel.line, 1);
        strict_1.default.equal(s2.channel, 'line');
    });
});
//# sourceMappingURL=shares.test.js.map