import { api } from './request';
import type { Post, PaginatedResponse } from '@/types';

export interface FeedParams {
  page: number;
  pageSize: number;
  type: 'follow' | 'recommend' | 'topic';
  topicId?: string;
  userId?: string;
}

export const getFeedList = (params: FeedParams) => 
  api.get<PaginatedResponse<Post>>('/feed/list', params);

export const getPostDetail = (postId: string) => 
  api.get<Post>(`/feed/${postId}`);

export const likePost = (postId: string) => 
  api.post<{ success: boolean }>(`/feed/${postId}/like`);

export const collectPost = (postId: string) => 
  api.post<{ success: boolean }>(`/feed/${postId}/collect`);

export const getLikedPosts = (params: { page: number; pageSize: number }) => 
  api.get<PaginatedResponse<Post>>('/feed/liked', params);

export const getCollectedPosts = (params: { page: number; pageSize: number }) => 
  api.get<PaginatedResponse<Post>>('/feed/collected', params);
