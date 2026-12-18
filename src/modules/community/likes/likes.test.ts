import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { LikesService } from './likes.service.js';

describe('LikesService', () => {
  it('toggles like on and off and updates count', () => {
    const service = new LikesService();
    const postId = 'post_like_1';
    const userId = 'user_1';

    const first = service.toggle(postId, userId);
    assert.equal(first.active, true);
    assert.equal(first.count, 1);

    const second = service.toggle(postId, userId);
    assert.equal(second.active, false);
    assert.equal(second.count, 0);
  });

  it('returns current like summary for a user', () => {
    const service = new LikesService();
    const postId = 'post_like_2';
    service.toggle(postId, 'user_a');

    const summaryA = service.getSummary(postId, 'user_a');
    assert.equal(summaryA.likedByMe, true);
    assert.equal(summaryA.count, 1);

    const summaryB = service.getSummary(postId, 'user_b');
    assert.equal(summaryB.likedByMe, false);
    assert.equal(summaryB.count, 1);
  });
});