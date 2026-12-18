export interface CommentItem {
  id: string;
  postId: string;
  userId: string;
  text: string;
  createdAt: string;
}

class CommentsService {
  private readonly commentsByPost = new Map<string, CommentItem[]>();
  private sequence = 0;

  addComment(postId: string, userId: string, text: string): CommentItem {
    this.sequence += 1;
    const item: CommentItem = {
      id: `c_${this.sequence}`,
      postId,
      userId,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    const list = this.commentsByPost.get(postId) ?? [];
    list.push(item);
    this.commentsByPost.set(postId, list);

    return item;
  }

  listComments(postId: string): CommentItem[] {
    return [...(this.commentsByPost.get(postId) ?? [])];
  }
}

export const commentsService = new CommentsService();