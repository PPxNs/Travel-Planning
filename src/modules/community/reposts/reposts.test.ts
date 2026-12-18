import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { repostsService } from './reposts.service.js';

describe('repostsService', () => {
  it('toggles repost state and tracks distinct users', () => {
    const postId = 'post_repost_1';

    const u1On = repostsService.toggleRepost(postId, 'u1');
    assert.equal(u1On.active, true);
    assert.equal(u1On.count, 1);

    const u2On = repostsService.toggleRepost(postId, 'u2');
    assert.equal(u2On.active, true);
    assert.equal(u2On.count, 2);

    const u1Off = repostsService.toggleRepost(postId, 'u1');
    assert.equal(u1Off.active, false);
    assert.equal(u1Off.count, 1);
  });

  it('reads repost status without mutating state', () => {
    const postId = 'post_repost_2';
    repostsService.toggleRepost(postId, 'u1');

    const status = repostsService.getRepostStatus(postId, 'u1');
    assert.equal(status.active, true);
    assert.equal(status.count, 1);
  });
});