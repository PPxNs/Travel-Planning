"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const strict_1 = __importDefault(require("node:assert/strict"));
const reposts_service_js_1 = require("./reposts.service.js");
(0, node_test_1.describe)('repostsService', () => {
    (0, node_test_1.it)('toggles repost state and tracks distinct users', () => {
        const postId = 'post_repost_1';
        const u1On = reposts_service_js_1.repostsService.toggleRepost(postId, 'u1');
        strict_1.default.equal(u1On.active, true);
        strict_1.default.equal(u1On.count, 1);
        const u2On = reposts_service_js_1.repostsService.toggleRepost(postId, 'u2');
        strict_1.default.equal(u2On.active, true);
        strict_1.default.equal(u2On.count, 2);
        const u1Off = reposts_service_js_1.repostsService.toggleRepost(postId, 'u1');
        strict_1.default.equal(u1Off.active, false);
        strict_1.default.equal(u1Off.count, 1);
    });
    (0, node_test_1.it)('reads repost status without mutating state', () => {
        const postId = 'post_repost_2';
        reposts_service_js_1.repostsService.toggleRepost(postId, 'u1');
        const status = reposts_service_js_1.repostsService.getRepostStatus(postId, 'u1');
        strict_1.default.equal(status.active, true);
        strict_1.default.equal(status.count, 1);
    });
});
//# sourceMappingURL=reposts.test.js.map