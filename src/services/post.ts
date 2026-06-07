import { api } from './request';
import type { Post, CreatePostRequest } from '@/types';

export const createPost = (data: CreatePostRequest) => 
  api.post<Post>('/post', data);

export const updatePost = (postId: string, data: Partial<CreatePostRequest>) => 
  api.put<Post>(`/post/${postId}`, data);

export const deletePost = (postId: string) => 
  api.delete<{ success: boolean }>(`/post/${postId}`);

export const sharePost = (postId: string) => 
  api.post<{ success: boolean }>(`/post/${postId}/share`);
