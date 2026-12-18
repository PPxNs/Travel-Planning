import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { bookmarksService } from './bookmarks.service.js';

describe('bookmarksService', () => {
  it('toggles bookmarks on and off per user', () => {
    const postId = 'post_bm_1';

    const on = bookmarksService.toggleBookmark(postId, 'u1');
    assert.equal(on.active, true);
    assert.equal(on.count, 1);

    const status = bookmarksService.getBookmarkStatus(postId, 'u1');
    assert.equal(status.active, true);

    const off = bookmarksService.toggleBookmark(postId, 'u1');
    assert.equal(off.active, false);
    assert.equal(off.count, 0);
  });
});