export interface ShareRecordResult {
  postId: string;
  userId: string;
  channel: string;
  count: number;
}

export interface ShareSummaryResult {
  postId: string;
  count: number;
  byChannel: Record<string, number>;
}

class SharesService {
  private readonly sharesByPost = new Map<string, { total: number; channels: Map<string, number> }>();

  private getOrCreateEntry(postId: string) {
    let entry = this.sharesByPost.get(postId);
    if (!entry) {
      entry = { total: 0, channels: new Map<string, number>() };
      this.sharesByPost.set(postId, entry);
    }
    return entry;
  }

  recordShare(postId: string, userId: string, channel = 'copy_link'): ShareRecordResult {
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

  getShareSummary(postId: string): ShareSummaryResult {
    const entry = this.getOrCreateEntry(postId);
    const byChannel: Record<string, number> = {};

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

export const sharesService = new SharesService();