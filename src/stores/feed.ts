import { writable, get } from 'svelte/store';
import type { Post, PaginatedResponse } from '@/types';
import { getFeedList, likePost as apiLikePost, collectPost as apiCollectPost } from '@/services/feed';

interface FeedState {
  posts: Post[];
  page: number;
  pageSize: number;
  hasMore: boolean;
  loading: boolean;
  refreshing: boolean;
  type: 'follow' | 'recommend' | 'topic';
}

function createFeedStore() {
  const initialState: FeedState = {
    posts: [],
    page: 1,
    pageSize: 10,
    hasMore: true,
    loading: false,
    refreshing: false,
    type: 'recommend',
  };

  const { subscribe, set, update } = writable<FeedState>(initialState);

  async function loadMore(params?: { topicId?: string; userId?: string }) {
    const state = get({ subscribe });
    if (state.loading || !state.hasMore) return;

    update(s => ({ ...s, loading: true }));
    
    try {
      const response: PaginatedResponse<Post> = await getFeedList({
        page: state.page,
        pageSize: state.pageSize,
        type: state.type,
        ...params,
      });
      
      update(s => ({
        ...s,
        posts: [...s.posts, ...response.list],
        page: s.page + 1,
        hasMore: response.hasMore,
        loading: false,
      }));
    } catch (e) {
      update(s => ({ ...s, loading: false }));
      console.error('Load feed error:', e);
    }
  }

  async function refresh(params?: { topicId?: string; userId?: string }) {
    const state = get({ subscribe });
    
    update(s => ({ ...s, refreshing: true, page: 1, posts: [], hasMore: true }));
    
    try {
      const response: PaginatedResponse<Post> = await getFeedList({
        page: 1,
        pageSize: state.pageSize,
        type: state.type,
        ...params,
      });
      
      update(s => ({
        ...s,
        posts: response.list,
        page: 2,
        hasMore: response.hasMore,
        refreshing: false,
      }));
    } catch (e) {
      update(s => ({ ...s, refreshing: false }));
      console.error('Refresh feed error:', e);
    }
  }

  async function likePost(postId: string) {
    try {
      await apiLikePost(postId);
      update(s => ({
        ...s,
        posts: s.posts.map(p => 
          p.id === postId 
            ? { 
                ...p, 
                isLiked: !p.isLiked, 
                likes: p.isLiked ? p.likes - 1 : p.likes + 1 
              }
            : p
        )
      }));
    } catch (e) {
      console.error('Like post error:', e);
    }
  }

  async function collectPost(postId: string) {
    try {
      await apiCollectPost(postId);
      update(s => ({
        ...s,
        posts: s.posts.map(p => 
          p.id === postId 
            ? { ...p, isCollected: !p.isCollected }
            : p
        )
      }));
    } catch (e) {
      console.error('Collect post error:', e);
    }
  }

  function setType(type: 'follow' | 'recommend' | 'topic') {
    update(s => ({ ...s, type, page: 1, posts: [], hasMore: true }));
  }

  function addPost(post: Post) {
    update(s => ({
      ...s,
      posts: [post, ...s.posts],
    }));
  }

  function updatePost(postId: string, updates: Partial<Post>) {
    update(s => ({
      ...s,
      posts: s.posts.map(p => p.id === postId ? { ...p, ...updates } : p)
    }));
  }

  function reset() {
    set(initialState);
  }

  return {
    subscribe,
    loadMore,
    refresh,
    likePost,
    collectPost,
    setType,
    addPost,
    updatePost,
    reset,
  };
}

export const feedStore = createFeedStore();
export const followedFeedStore = createFeedStore();
export const userFeedStore = createFeedStore();
