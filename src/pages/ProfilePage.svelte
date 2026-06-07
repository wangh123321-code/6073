<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { navigate, useLocation } from 'svelte-routing';
  import { ArrowLeft, Grid3X3, Bookmark, Heart, Settings, UserPlus, UserCheck } from 'lucide-svelte';
  import type { User, CurrentUser, Post, CatProfile } from '@/types';
  import { formatNumber, formatAge } from '@/utils/format';
  import { getUserProfile, followUser, getUserPosts } from '@/services/user';
  import { getCollectedPosts, getLikedPosts } from '@/services/feed';
  import { ui } from '@/stores/ui';
  import { currentUser } from '@/stores/user';
  import Avatar from '@/components/common/Avatar.svelte';
  import Button from '@/components/common/Button.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';
  import EmptyState from '@/components/common/EmptyState.svelte';
  import PostCard from '@/components/feed/PostCard.svelte';

  const location = useLocation();
  let userId = '';
  let unwatch: () => void;

  let profile: User | CurrentUser | null = null;
  let posts: Post[] = [];
  let collectedPosts: Post[] = [];
  let likedPosts: Post[] = [];
  let activeTab = 'posts';
  let loading = true;
  let loadingPosts = false;
  let isFollowing = false;
  let isOwnProfile = false;

  $: if ($currentUser.data && profile) {
    isOwnProfile = $currentUser.data.id === profile.id;
  }

  async function loadProfile() {
    loading = true;
    try {
      profile = await getUserProfile(userId);
      if ('isFollowing' in profile) {
        isFollowing = profile.isFollowing;
      }
      await loadPosts();
    } catch (error) {
      ui.showToast('加载用户信息失败', 'error');
    } finally {
      loading = false;
    }
  }

  async function loadPosts() {
    loadingPosts = true;
    try {
      const [postsRes, collectedRes, likedRes] = await Promise.all([
        getUserPosts({ userId, page: 1, pageSize: 20 }),
        getCollectedPosts({ page: 1, pageSize: 20 }),
        getLikedPosts({ page: 1, pageSize: 20 }),
      ]);
      posts = postsRes.items;
      collectedPosts = collectedRes.items;
      likedPosts = likedRes.items;
    } catch (error) {
      console.error('加载动态失败', error);
    } finally {
      loadingPosts = false;
    }
  }

  async function handleFollow() {
    if (!profile) return;
    
    const oldIsFollowing = isFollowing;
    isFollowing = !isFollowing;
    
    try {
      const result = await followUser(profile.id);
      isFollowing = result.isFollowing;
      ui.showToast(isFollowing ? '关注成功' : '已取消关注', 'success');
    } catch (error) {
      isFollowing = oldIsFollowing;
      ui.showToast('操作失败', 'error');
    }
  }

  function goToCollections() {
    navigate(`/profile/${userId}/collections`);
  }

  function goBack() {
    navigate(-1 as unknown as string);
  }

  function extractUserId() {
    const parts = location.pathname.split('/');
    return parts[2] || '';
  }

  onMount(() => {
    userId = extractUserId();
    loadProfile();
  });
</script>

<div class="space-y-6">
  <div class="flex items-center gap-4">
    <button 
      class="p-2 hover:bg-white rounded-full transition-colors"
      on:click={goBack}
    >
      <ArrowLeft size={20} class="text-gray-600" />
    </button>
    <h1 class="text-xl font-bold text-gray-800">个人主页</h1>
    <div class="flex-1" />
    {#if isOwnProfile}
      <button class="p-2 hover:bg-white rounded-full transition-colors">
        <Settings size={20} class="text-gray-600" />
      </button>
    {/if}
  </div>

  {#if loading}
    <div class="card p-6 space-y-6">
      <div class="flex items-start gap-4">
        <Skeleton width={96} height={96} rounded="full" />
        <div class="flex-1 space-y-3">
          <Skeleton width={150} height={24} />
          <Skeleton width={200} height={16} />
          <div class="flex gap-8 pt-2">
            <Skeleton width={60} height={16} />
            <Skeleton width={60} height={16} />
            <Skeleton width={60} height={16} />
          </div>
        </div>
      </div>
      <Skeleton width="100%" height={80} />
      <div class="grid grid-cols-3 gap-4">
        <Skeleton width="100%" height={100} rounded="2xl" />
        <Skeleton width="100%" height={100} rounded="2xl" />
        <Skeleton width="100%" height={100} rounded="2xl" />
      </div>
    </div>
  {:else if profile}
    <div class="card p-6 space-y-6">
      <div class="flex items-start gap-4">
        <Avatar src={profile.avatar} name={profile.nickname} size={96} />
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <h2 class="text-xl font-bold text-gray-800">{profile.nickname}</h2>
            {#if profile.verified}
              <div class="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" class="w-3 h-3">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
              </div>
            {/if}
          </div>
          <p class="text-gray-500 text-sm mt-1">@{profile.username}</p>
          
          {#if profile.bio}
            <p class="text-gray-700 mt-3 leading-relaxed">{profile.bio}</p>
          {/if}
          
          <div class="flex items-center gap-6 mt-4">
            <div class="text-center">
              <p class="text-xl font-bold text-gray-800">{formatNumber(profile.postsCount || 0)}</p>
              <p class="text-xs text-gray-500">动态</p>
            </div>
            <div class="text-center">
              <p class="text-xl font-bold text-gray-800">{formatNumber(profile.followingCount || 0)}</p>
              <p class="text-xs text-gray-500">关注</p>
            </div>
            <div class="text-center">
              <p class="text-xl font-bold text-gray-800">{formatNumber(profile.followersCount || 0)}</p>
              <p class="text-xs text-gray-500">粉丝</p>
            </div>
          </div>
        </div>
        
        {#if !isOwnProfile}
          <Button 
            variant={isFollowing ? 'secondary' : 'primary'}
            on:click={handleFollow}
          >
            <div class="flex items-center gap-1">
              {#if isFollowing}
                <UserCheck size={16} />
                <span>已关注</span>
              {:else}
                <UserPlus size={16} />
                <span>关注</span>
              {/if}
            </div>
          </Button>
        {/if}
      </div>

      {#if 'cats' in profile && profile.cats && profile.cats.length > 0}
        <div>
          <h3 class="font-semibold text-gray-800 mb-3">🐱 我的猫咪</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {#each profile.cats as cat}
              <div class="bg-gradient-to-br from-primary-50 to-sakura-50 rounded-2xl p-4">
                <div class="flex items-center gap-3">
                  <img src={cat.avatar} alt={cat.name} class="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" />
                  <div class="flex-1 min-w-0">
                    <p class="font-semibold text-gray-800 truncate">{cat.name}</p>
                    <p class="text-sm text-gray-500">{cat.breed}</p>
                    <p class="text-xs text-gray-400">{formatAge(cat.age)}</p>
                  </div>
                </div>
                {#if cat.bio}
                  <p class="text-sm text-gray-600 mt-2 line-clamp-2">{cat.bio}</p>
                {/if}
              </div>
            {/each}
          </div>
        </div>
      {/if}
    </div>

    <div class="card overflow-hidden">
      <div class="flex border-b border-gray-100">
        <button 
          class="flex-1 flex items-center justify-center gap-2 py-4 font-medium transition-colors"
          class:text-primary-500={activeTab === 'posts'}
          class:text-gray-500={activeTab !== 'posts'}
          class:border-b-2={activeTab === 'posts'}
          class:border-primary-500={activeTab === 'posts'}
          on:click={() => activeTab = 'posts'}
        >
          <Grid3X3 size={18} />
          <span>动态</span>
        </button>
        <button 
          class="flex-1 flex items-center justify-center gap-2 py-4 font-medium transition-colors"
          class:text-primary-500={activeTab === 'collected'}
          class:text-gray-500={activeTab !== 'collected'}
          class:border-b-2={activeTab === 'collected'}
          class:border-primary-500={activeTab === 'collected'}
          on:click={() => activeTab = 'collected'}
        >
          <Bookmark size={18} />
          <span>收藏</span>
        </button>
        <button 
          class="flex-1 flex items-center justify-center gap-2 py-4 font-medium transition-colors"
          class:text-primary-500={activeTab === 'liked'}
          class:text-gray-500={activeTab !== 'liked'}
          class:border-b-2={activeTab === 'liked'}
          class:border-primary-500={activeTab === 'liked'}
          on:click={() => activeTab = 'liked'}
        >
          <Heart size={18} />
          <span>喜欢</span>
        </button>
      </div>

      <div class="p-4">
        {#if loadingPosts}
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {#each [1, 2, 3, 4] as _}
              <div class="space-y-3">
                <Skeleton width="100%" height={200} rounded="2xl" />
                <Skeleton width="60%" height={16} />
              </div>
            {/each}
          </div>
        {:else}
          {#if activeTab === 'posts'}
            {#if posts.length > 0}
              <div class="space-y-4">
                {#each posts as post}
                  <PostCard {post} />
                {/each}
              </div>
            {:else}
              <EmptyState 
                icon="📝" 
                title="还没有动态" 
                description={isOwnProfile ? "快去发布第一条动态吧~" : "TA还没有发布过动态"}
              />
            {/if}
          {:else if activeTab === 'collected'}
            {#if collectedPosts.length > 0}
              <div class="space-y-4">
                {#each collectedPosts as post}
                  <PostCard {post} />
                {/each}
              </div>
            {:else}
              <EmptyState 
                icon="🔖" 
                title="还没有收藏" 
                description={isOwnProfile ? "看到喜欢的动态就收藏起来吧~" : "TA还没有收藏任何动态"}
              />
            {/if}
          {:else if activeTab === 'liked'}
            {#if likedPosts.length > 0}
              <div class="space-y-4">
                {#each likedPosts as post}
                  <PostCard {post} />
                {/each}
              </div>
            {:else}
              <EmptyState 
                icon="❤️" 
                title="还没有喜欢" 
                description={isOwnProfile ? "遇到喜欢的动态就点个赞吧~" : "TA还没有喜欢任何动态"}
              />
            {/if}
          {/if}
        {/if}
      </div>
    </div>
  {/if}
</div>
