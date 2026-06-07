import type { User } from './user';

export interface CatTag {
  id: string;
  name: string;
  breed: string;
  age: number;
  avatar?: string;
}

export interface StickerTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export interface StickerInstance {
  id: string;
  stickerId: string;
  transform: StickerTransform;
  zIndex: number;
}

export interface ImageEditMetadata {
  filterId: string;
  rotation: number;
  flipX: boolean;
  flipY: boolean;
  stickers: StickerInstance[];
  crop?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  exportQuality: number;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images: string[];
  imageEditMetadata?: ImageEditMetadata[];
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
  imageEditMetadata?: ImageEditMetadata[];
  catTags: Omit<CatTag, 'id'>[];
  topics: string[];
  visibility: 'public' | 'friends' | 'private';
}

export interface PostFilter {
  type: 'follow' | 'recommend' | 'topic';
  topicId?: string;
  userId?: string;
}
