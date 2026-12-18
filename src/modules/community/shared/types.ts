export type UserId = string;
export type PostId = string;

export interface ToggleResult {
  postId: PostId;
  userId: UserId;
  active: boolean;
  count: number;
}