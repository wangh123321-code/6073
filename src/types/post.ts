import type { User } from './user';

export interface CatTag {
  id: string;
  name: string;
  breed: string;
  age: number;
  avatar?: string;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images: string[];
  catTags: CatTag[];
  topics: string[];
  visibility: 'public' | 'friends' | 'private';
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isCollected: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface CreatePostRequest {
  content: string;
  images: string[];
  catTags: Omit<CatTag, 'id'>[];
  topics: string[];
  visibility: 'public' | 'friends' | 'private';
}

export interface PostFilter {
  type: 'follow' | 'recommend' | 'topic';
  topicId?: string;
  userId?: string;
}
