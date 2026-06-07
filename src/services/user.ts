import { api } from './request';
import type { User, CurrentUser, PaginatedResponse, Post } from '@/types';

export const getCurrentUser = () => 
  api.get<CurrentUser>('/user/me');

export const getUserProfile = (userId: string) => 
  api.get<User | CurrentUser>(`/user/${userId}`);

export const followUser = (userId: string) => 
  api.post<{ success: boolean; isFollowing: boolean }>(`/user/${userId}/follow`);

export const getUserPosts = (params: { userId: string; page: number; pageSize: number }) => 
  api.get<PaginatedResponse<Post>>('/feed/list', { ...params, type: 'recommend' });

export const searchUsers = (keyword: string) => 
  api.get<User[]>('/users/search', { keyword });

export const updateProfile = (data: Partial<CurrentUser>) => 
  api.put<CurrentUser>('/user/me', data);
