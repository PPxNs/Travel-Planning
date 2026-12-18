"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sharesService = void 0;
class SharesService {
    sharesByPost = new Map();
    getOrCreateEntry(postId) {
        let entry = this.sharesByPost.get(postId);
        if (!entry) {
            entry = { total: 0, channels: new Map() };
            this.sharesByPost.set(postId, entry);
        }
        return entry;
    }
    recordShare(postId, userId, channel = 'copy_link') {
        const normalizedChannel = channel.trim() || 'copy_link';
        const entry = this.getOrCreateEntry(postId);
        entry.total += 1;
        entry.channels.set(normalizedChannel, (entry.channels.get(normalizedChannel) ?? 0) + 1);
        return {
            postId,
            userId,
            channel: normalizedChannel,
            count: entry.total,
        };
    }
    getShareSummary(postId) {
        const entry = this.getOrCreateEntry(postId);
        const byChannel = {};
        for (const [channel, count] of entry.channels.entries()) {
            byChannel[channel] = count;
        }
        return {
            postId,
            count: entry.total,
            byChannel,
        };
    }
}
exports.sharesService = new SharesService();
//# sourceMappingURL=shares.service.js.map