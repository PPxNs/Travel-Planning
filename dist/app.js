"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const likes_routes_js_1 = require("./modules/community/likes/likes.routes.js");
const reposts_routes_js_1 = require("./modules/community/reposts/reposts.routes.js");
const comments_routes_js_1 = require("./modules/community/comments/comments.routes.js");
const shares_routes_js_1 = require("./modules/community/shares/shares.routes.js");
const bookmarks_routes_js_1 = require("./modules/community/bookmarks/bookmarks.routes.js");
function createApp() {
    const app = (0, express_1.default)();
    app.use(express_1.default.json());
    app.use('/api/community', likes_routes_js_1.likesRouter);
    app.use('/api/community', reposts_routes_js_1.repostsRouter);
    app.use('/api/community', comments_routes_js_1.commentsRouter);
    app.use('/api/community', shares_routes_js_1.sharesRouter);
    app.use('/api/community', bookmarks_routes_js_1.bookmarksRouter);
    return app;
}
//# sourceMappingURL=app.js.map