<script lang="ts">
  import { onMount, onDestroy, createEventDispatcher } from 'svelte';
  import type { Post } from '@/types';
  import PostCard from './PostCard.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';
  import EmptyState from '@/components/common/EmptyState.svelte';
  
  export let posts: Post[] = [];
  export let loading = false;
  export let hasMore = true;
  export let refreshing = false;
  
  const dispatch = createEventDispatcher();
  
  let containerRef: HTMLElement;
  let sentinelRef: HTMLElement;
  let observer: IntersectionObserver;
  
  const estimatedItemHeight = 500;
  const buffer = 5;
  
  let visibleStart = 0;
  let visibleEnd = 20;
  
  function handleIntersection(entries: IntersectionObserverEntry[]) {
    entries.forEach(entry => {
      if (entry.isIntersecting && hasMore && !loading) {
        dispatch('loadMore');
      }
    });
  }
  
  function handleScroll() {
    if (!containerRef) return;
    
    const scrollTop = containerRef.scrollTop;
    const viewportHeight = containerRef.clientHeight;
    
    const startIndex = Math.max(0, Math.floor(scrollTop / estimatedItemHeight) - buffer);
    const endIndex = Math.min(
      posts.length,
      Math.ceil((scrollTop + viewportHeight) / estimatedItemHeight) + buffer
    );
    
    if (startIndex !== visibleStart || endIndex !== visibleEnd) {
      visibleStart = startIndex;
      visibleEnd = endIndex;
    }
  }
  
  function handlePullRefresh(e: TouchEvent) {
    if (containerRef && containerRef.scrollTop === 0 && !refreshing) {
      const touch = e.touches[0];
      const startY = touch.clientY;
      
      function handleMove(e: TouchEvent) {
        const currentY = e.touches[0].clientY;
        const diff = currentY - startY;
        if (diff > 80) {
          dispatch('refresh');
          document.removeEventListener('touchmove', handleMove);
          document.removeEventListener('touchend', handleEnd);
        }
      }
      
      function handleEnd() {
        document.removeEventListener('touchmove', handleMove);
        document.removeEventListener('touchend', handleEnd);
      }
      
      document.addEventListener('touchmove', handleMove, { passive: true });
      document.addEventListener('touchend', handleEnd);
    }
  }
  
  onMount(() => {
    if (sentinelRef) {
      observer = new IntersectionObserver(handleIntersection, {
        root: containerRef,
        threshold: 0.1,
      });
      observer.observe(sentinelRef);
    }
    
    if (containerRef) {
      containerRef.addEventListener('scroll', handleScroll, { passive: true });
      containerRef.addEventListener('touchstart', handlePullRefresh, { passive: true });
    }
  });
  
  onDestroy(() => {
    if (observer) observer.disconnect();
    if (containerRef) {
      containerRef.removeEventListener('scroll', handleScroll);
      containerRef.removeEventListener('touchstart', handlePullRefresh);
    }
  });
  
  $: visiblePosts = posts.slice(visibleStart, visibleEnd);
  $: offsetY = visibleStart * estimatedItemHeight;
</script>

<div class="relative">
  {#if refreshing}
    <div class="sticky top-0 z-10 py-4 text-center bg-cream-100/80 backdrop-blur-sm">
      <div class="inline-flex items-center gap-2 text-primary-500">
        <div class="w-6 h-6 border-2 border-primary-300 border-t-primary-500 rounded-full animate-spin" />
        <span class="text-sm font-medium">正在加载新内容...</span>
      </div>
    </div>
  {/if}
  
  <div 
    bind:this={containerRef}
    class="feed-container overflow-y-auto"
    style="max-height: calc(100vh - 120px);"
  >
    {#if posts.length === 0 && !loading}
      <EmptyState 
        emoji="🐾" 
        title="还没有动态" 
        description="快来发布第一条关于你家猫咪的动态吧~"
      />
    {:else}
      <div style="height: {posts.length * estimatedItemHeight}px; position: relative;">
        <div style="transform: translateY({offsetY}px);">
          {#each visiblePosts as post (post.id)}
            <div style="min-height: {estimatedItemHeight}px;">
              <PostCard {post} />
            </div>
          {/each}
        </div>
      </div>
      
      <div bind:this={sentinelRef} class="h-1" />
      
      {#if loading && hasMore}
        <div class="py-8 space-y-4">
          {#each { length: 3 } as _}
            <div class="card p-5 space-y-4">
              <div class="flex items-center gap-3">
                <Skeleton width="w-10" height="h-10" rounded="rounded-full" />
                <div class="space-y-2 flex-1">
                  <Skeleton width="w-32" height="h-4" />
                  <Skeleton width="w-20" height="h-3" />
                </div>
              </div>
              <Skeleton height="h-16" />
              <Skeleton height="h-48" rounded="rounded-2xl" />
              <div class="flex gap-4">
                <Skeleton width="w-16" height="h-8" />
                <Skeleton width="w-16" height="h-8" />
                <Skeleton width="w-16" height="h-8" />
              </div>
            </div>
          {/each}
        </div>
      {:else if !hasMore && posts.length > 0}
        <div class="py-8 text-center text-gray-400 text-sm">
          — 已经到底啦 —
        </div>
      {/if}
    {/if}
  </div>
</div>
