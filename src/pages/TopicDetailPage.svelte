<script lang="ts">
  import { onMount } from 'svelte';
  import { navigate, useLocation } from 'svelte-routing';
  import { ArrowLeft, Hash, TrendingUp, BookmarkPlus, Check, Share2 } from 'lucide-svelte';
  import type { Topic, Post } from '@/types';
  import { formatNumber } from '@/utils/format';
  import { getTopicDetail, followTopic } from '@/services/topic';
  import { getFeedList } from '@/services/feed';
  import { ui } from '@/stores/ui';
  import { currentUser } from '@/stores/user';
  import Button from '@/components/common/Button.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';
  import EmptyState from '@/components/common/EmptyState.svelte';
  import PostCard from '@/components/feed/PostCard.svelte';
  import Tag from '@/components/common/Tag.svelte';

  const location = useLocation();
  let topicId = '';

  let topic: Topic | null = null;
  let posts: Post[] = [];
  let loading = true;
  let loadingPosts = false;
  let isFollowing = false;
  let hasMore = true;
  let page = 1;

  async function loadTopic() {
    loading = true;
    try {
      topic = await getTopicDetail(topicId);
      isFollowing = topic.isFollowed || false;
      await loadPosts(true);
    } catch (error) {
      ui.showToast('加载话题失败', 'error');
    } finally {
      loading = false;
    }
  }

  async function loadPosts(reset = false) {
    if (reset) {
      page = 1;
      hasMore = true;
    }
    if (!hasMore) return;

    loadingPosts = true;
    try {
      const result = await getFeedList({
        page,
        pageSize: 20,
        type: 'topic',
        topicId,
      });
      if (reset) {
        posts = result.items;
      } else {
        posts = [...posts, ...result.items];
      }
      hasMore = result.hasMore;
      page += 1;
    } catch (error) {
      console.error('加载动态失败', error);
    } finally {
      loadingPosts = false;
    }
  }

  async function handleFollow() {
    if (!topic) return;
    
    if (!$currentUser.isLoggedIn) {
      ui.showToast('请先登录', 'warning');
      return;
    }

    const oldIsFollowing = isFollowing;
    isFollowing = !isFollowing;

    try {
      const result = await followTopic(topic.id);
      isFollowing = result.isFollowed;
      ui.showToast(isFollowing ? '已订阅话题' : '已取消订阅', 'success');
    } catch (error) {
      isFollowing = oldIsFollowing;
      ui.showToast('操作失败', 'error');
    }
  }

  function handleShare() {
    ui.showToast('分享链接已复制', 'success');
  }

  function goBack() {
    navigate(-1 as unknown as string);
  }

  function extractTopicId() {
    const parts = location.pathname.split('/');
    return parts[2] || '';
  }

  function handleScroll(e: Event) {
    const target = e.target as HTMLElement;
    const bottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 100;
    if (bottom && !loadingPosts && hasMore) {
      loadPosts();
    }
  }

  onMount(() => {
    topicId = extractTopicId();
    loadTopic();
  });
</script>

<div class="space-y-6" on:scroll={handleScroll}>
  <div class="flex items-center gap-4">
    <button 
      class="p-2 hover:bg-white rounded-full transition-colors"
      on:click={goBack}
    >
      <ArrowLeft size={20} class="text-gray-600" />
    </button>
    <h1 class="text-xl font-bold text-gray-800">话题详情</h1>
    <div class="flex-1" />
    <button 
      class="p-2 hover:bg-white rounded-full transition-colors"
      on:click={handleShare}
    >
      <Share2 size={20} class="text-gray-600" />
    </button>
  </div>

  {#if loading}
    <div class="card p-6 space-y-6">
      <Skeleton width={100} height={32} />
      <Skeleton width="100%" height={60} />
      <div class="flex gap-8">
        <Skeleton width={80} height={16} />
        <Skeleton width={80} height={16} />
      </div>
      <div class="flex gap-4">
        <Skeleton width={100} height={40} rounded="2xl" />
        <Skeleton width={100} height={40} rounded="2xl" />
      </div>
    </div>
    <div class="space-y-4">
      {#each [1, 2, 3] as _}
        <div class="card p-4 space-y-3">
          <div class="flex items-center gap-3">
            <Skeleton width={40} height={40} rounded="full" />
            <div class="space-y-2">
              <Skeleton width={100} height={14} />
              <Skeleton width={60} height={12} />
            </div>
          </div>
          <Skeleton width="100%" height={20} />
          <Skeleton width="100%" height={200} rounded="2xl" />
        </div>
      {/each}
    </div>
  {:else if topic}
    <div class="card p-6 space-y-4">
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <Hash size={24} class="text-primary-500 flex-shrink-0" />
            <h2 class="text-2xl font-bold text-gray-800">{topic.name}</h2>
            {#if topic.isHot}
              <Tag variant="filled">🔥 热门话题</Tag>
            {/if}
          </div>
          {#if topic.description}
            <p class="text-gray-600 mt-3 leading-relaxed">{topic.description}</p>
          {/if}
        </div>
        <div class="w-16 h-16 bg-gradient-to-br from-primary-400 to-sakura-400 rounded-2xl flex items-center justify-center text-white text-2xl flex-shrink-0">
          🐱
        </div>
      </div>

      <div class="flex items-center gap-8">
        <div>
          <p class="text-xl font-bold text-gray-800">{formatNumber(topic.postsCount)}</p>
          <p class="text-xs text-gray-500">条动态</p>
        </div>
        <div>
          <p class="text-xl font-bold text-gray-800">{formatNumber(topic.followersCount)}</p>
          <p class="text-xs text-gray-500">人订阅</p>
        </div>
        {#if topic.todayPosts}
          <div>
            <p class="text-xl font-bold text-primary-500">+{formatNumber(topic.todayPosts)}</p>
            <p class="text-xs text-gray-500">今日新增</p>
          </div>
        {/if}
      </div>

      <div class="flex gap-3">
        <Button 
          variant={isFollowing ? 'secondary' : 'primary'}
          on:click={handleFollow}
          class="flex-1"
        >
          <div class="flex items-center justify-center gap-2">
            {#if isFollowing}
              <Check size={18} />
              <span>已订阅</span>
            {:else}
              <BookmarkPlus size={18} />
              <span>订阅话题</span>
            {/if}
          </div>
        </Button>
        <Button variant="outline" on:click={() => navigate('/post')}>
          <div class="flex items-center gap-2">
            <Hash size={16} />
            <span>发布动态</span>
          </div>
        </Button>
      </div>
    </div>

    <div>
      <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <TrendingUp size={18} class="text-primary-500" />
        热门动态
      </h3>
      
      {#if posts.length > 0}
        <div class="space-y-4">
          {#each posts as post}
            <PostCard {post} />
          {/each}
        </div>
        
        {#if loadingPosts}
          <div class="py-8 text-center">
            <div class="w-8 h-8 border-2 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto" />
            <p class="text-sm text-gray-500 mt-2">加载中...</p>
          </div>
        {/if}
        
        {#if !hasMore && posts.length > 0}
          <p class="text-center text-sm text-gray-400 py-6">已经到底啦~</p>
        {/if}
      {:else if !loadingPosts}
        <EmptyState 
          icon="📝" 
          title="这个话题还没有动态" 
          description="快来发布第一条动态吧~"
        />
      {/if}
    </div>
  {/if}
</div>
