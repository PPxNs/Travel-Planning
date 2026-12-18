import type { PostId, ToggleResult, UserId } from '../shared/types.js';

export class LikesService {
  private readonly likesByPost = new Map<PostId, Set<UserId>>();

  toggle(postId: PostId, userId: UserId): ToggleResult {
    let users = this.likesByPost.get(postId);
    if (!users) {
      users = new Set<UserId>();
      this.likesByPost.set(postId, users);
    }

    let active: boolean;
    if (users.has(userId)) {
      users.delete(userId);
      active = false;
    } else {
      users.add(userId);
      active = true;
    }

    return {
      postId,
      userId,
      active,
      count: users.size,
    };
  }

  getSummary(postId: PostId, userId?: UserId) {
    const users = this.likesByPost.get(postId);
    return {
      postId,
      count: users ? users.size : 0,
      likedByMe: userId && users ? users.has(userId) : false,
    };
  }
}

export const likesService = new LikesService();