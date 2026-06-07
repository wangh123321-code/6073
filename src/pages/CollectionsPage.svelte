<script lang="ts">
  import { onMount } from 'svelte';
  import { navigate } from 'svelte-routing';
  import { ArrowLeft, Bookmark, Grid3X3, Heart } from 'lucide-svelte';
  import type { Post } from '@/types';
  import { getCollectedPosts, getLikedPosts } from '@/services/feed';
  import { ui } from '@/stores/ui';
  import EmptyState from '@/components/common/EmptyState.svelte';
  import PostCard from '@/components/feed/PostCard.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';

  let activeTab = 'collected';
  let collectedPosts: Post[] = [];
  let likedPosts: Post[] = [];
  let loading = true;

  async function loadData() {
    loading = true;
    try {
      const [collectedRes, likedRes] = await Promise.all([
        getCollectedPosts({ page: 1, pageSize: 50 }),
        getLikedPosts({ page: 1, pageSize: 50 }),
      ]);
      collectedPosts = collectedRes.items;
      likedPosts = likedRes.items;
    } catch (error) {
      ui.showToast('加载失败', 'error');
    } finally {
      loading = false;
    }
  }

  function goBack() {
    navigate(-1 as unknown as string);
  }

  onMount(() => {
    loadData();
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
    <h1 class="text-xl font-bold text-gray-800">我的收藏</h1>
  </div>

  <div class="card overflow-hidden">
    <div class="flex border-b border-gray-100">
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
        {#if collectedPosts.length > 0}
          <span class="text-xs px-2 py-0.5 bg-primary-100 text-primary-600 rounded-full">{collectedPosts.length}</span>
        {/if}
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
        {#if likedPosts.length > 0}
          <span class="text-xs px-2 py-0.5 bg-primary-100 text-primary-600 rounded-full">{likedPosts.length}</span>
        {/if}
      </button>
    </div>

    <div class="p-4">
      {#if loading}
        <div class="space-y-4">
          {#each [1, 2, 3] as _}
            <div class="space-y-3">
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
      {:else}
        {#if activeTab === 'collected'}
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
              description="看到喜欢的动态就收藏起来吧~"
            />
          {/if}
        {:else}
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
              description="遇到喜欢的动态就点个赞吧~"
            />
          {/if}
        {/if}
      {/if}
    </div>
  </div>
</div>
