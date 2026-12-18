export interface BookmarkStateResult {
  postId: string;
  userId: string;
  active: boolean;
  count: number;
}

class BookmarksService {
  private readonly postBookmarkers = new Map<string, Set<string>>();

  private getOrCreateSet(postId: string): Set<string> {
    let users = this.postBookmarkers.get(postId);
    if (!users) {
      users = new Set<string>();
      this.postBookmarkers.set(postId, users);
    }
    return users;
  }

  toggleBookmark(postId: string, userId: string): BookmarkStateResult {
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

  getBookmarkStatus(postId: string, userId = ''): BookmarkStateResult {
    const users = this.getOrCreateSet(postId);
    return {
      postId,
      userId,
      active: userId ? users.has(userId) : false,
      count: users.size,
    };
  }
}

export const bookmarksService = new BookmarksService();