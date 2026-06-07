import type { User } from './user';

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  user: User;
  parentId: string | null;
  replyToUser?: User;
  content: string;
  images: string[];
  likes: number;
  isLiked: boolean;
  createdAt: string;
  replies?: Comment[];
  repliesCount?: number;
}

export interface CreateCommentRequest {
  postId: string;
  parentId?: string;
  replyToUserId?: string;
  content: string;
  images: string[];
}
