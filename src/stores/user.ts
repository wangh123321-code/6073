import { writable, derived } from 'svelte/store';
import type { CurrentUser, User } from '@/types';
import { getCurrentUser, followUser as apiFollowUser } from '@/services/user';

function createUserStore() {
  const { subscribe, set, update } = writable<CurrentUser | null>(null);
  const loading = writable(false);
  const error = writable<string | null>(null);

  async function loadCurrentUser() {
    loading.set(true);
    error.set(null);
    try {
      const user = await getCurrentUser();
      set(user);
    } catch (e) {
      error.set('加载用户信息失败');
      console.error(e);
    } finally {
      loading.set(false);
    }
  }

  async function followUser(userId: string) {
    try {
      const result = await apiFollowUser(userId);
      update(user => {
        if (!user) return user;
        return {
          ...user,
          followingCount: result.isFollowing 
            ? user.followingCount + 1 
            : user.followingCount - 1
        };
      });
      return result;
    } catch (e) {
      console.error('Follow error:', e);
      throw e;
    }
  }

  function updateUser(updates: Partial<CurrentUser>) {
    update(user => user ? { ...user, ...updates } : null);
  }

  return {
    subscribe,
    loading: { subscribe: loading.subscribe },
    error: { subscribe: error.subscribe },
    loadCurrentUser,
    followUser,
    updateUser,
    set,
  };
}

export const currentUser = createUserStore();

export const isLoggedIn = derived(currentUser, $user => $user !== null);
