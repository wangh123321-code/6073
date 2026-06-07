import { api } from './request';
import type { Comment, CreateCommentRequest } from '@/types';

export const getComments = (postId: string) => 
  api.get<Comment[]>(`/comments/${postId}`);

export const createComment = (data: CreateCommentRequest) => 
  api.post<Comment>('/comments', data);

export const likeComment = (commentId: string) => 
  api.post<{ success: boolean }>(`/comments/${commentId}/like`);

export const deleteComment = (commentId: string) => 
  api.delete<{ success: boolean }>(`/comments/${commentId}`);
