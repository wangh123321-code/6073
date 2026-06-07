import { api } from './request';
import type { Topic, TopicCategory } from '@/types';

export interface TopicListResponse {
  categories: TopicCategory[];
  list: Topic[];
}

export const getTopicList = (category?: string) => 
  api.get<TopicListResponse>('/topics', { category });

export const getHotTopics = (limit: number = 10) => 
  api.get<Topic[]>('/topics/hot', { limit });

export const getTopicDetail = (topicId: string) => 
  api.get<Topic>(`/topics/${topicId}`);

export const followTopic = (topicId: string) => 
  api.post<{ success: boolean; isFollowed: boolean }>(`/topics/${topicId}/follow`);
