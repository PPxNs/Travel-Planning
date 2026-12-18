import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { commentsService } from './comments.service.js';

describe('commentsService', () => {
  it('adds trimmed comments and lists them in order', () => {
    const postId = 'post_comment_1';

    const c1 = commentsService.addComment(postId, 'u1', '  ยอดเยี่ยม  ');
    const c2 = commentsService.addComment(postId, 'u2', 'เห็นด้วยครับ');

    assert.equal(c1.text, 'ยอดเยี่ยม');
    assert.equal(c1.postId, postId);
    assert.ok(c1.id.startsWith('c_'));
    assert.ok(c1.createdAt.length > 0);

    const list = commentsService.listComments(postId);
    assert.equal(list.length, 2);
    assert.equal(list[0].id, c1.id);
    assert.equal(list[1].text, 'เห็นด้วยครับ');
  });

  it('returns an isolated copy when listing comments', () => {
    const postId = 'post_comment_2';
    commentsService.addComment(postId, 'u1', 'คอมเมนต์แรก');

    const list = commentsService.listComments(postId);
    list.pop();

    assert.equal(commentsService.listComments(postId).length, 1);
  });
});