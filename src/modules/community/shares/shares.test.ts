import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { sharesService } from './shares.service.js';

describe('sharesService', () => {
  it('records shares, defaults blank channel to copy_link, and summarizes by channel', () => {
    const postId = 'post_share_1';

    const s1 = sharesService.recordShare(postId, 'u1', '   ');
    const s2 = sharesService.recordShare(postId, 'u2', 'line');
    const s3 = sharesService.recordShare(postId, 'u1', 'copy_link');

    assert.equal(s1.channel, 'copy_link');
    assert.equal(s3.count, 3);

    const summary = sharesService.getShareSummary(postId);
    assert.equal(summary.count, 3);
    assert.equal(summary.byChannel.copy_link, 2);
    assert.equal(summary.byChannel.line, 1);
    assert.equal(s2.channel, 'line');
  });
});