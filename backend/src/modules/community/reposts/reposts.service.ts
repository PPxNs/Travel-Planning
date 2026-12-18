export interface RepostStateResult {
  postId: string;
  userId: string;
  active: boolean;
  count: number;
}

class RepostsService {
  private readonly postReposters = new Map<string, Set<string>>();

  private getOrCreateSet(postId: string): Set<string> {
    let users = this.postReposters.get(postId);
    if (!users) {
      users = new Set<string>();
      this.postReposters.set(postId, users);
    }
    return users;
  }

  toggleRepost(postId: string, userId: string): RepostStateResult {
    const users = this.getOrCreateSet(postId);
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

  getRepostStatus(postId: string, userId = ''): RepostStateResult {
    const users = this.getOrCreateSet(postId);
    return {
      postId,
      userId,
      active: userId ? users.has(userId) : false,
      count: users.size,
    };
  }
}

export const repostsService = new RepostsService();