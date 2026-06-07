<script lang="ts">
  import { navigate } from 'svelte-routing';
  import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-svelte';
  import type { Post } from '@/types';
  import { formatTime, formatNumber, formatAge } from '@/utils/format';
  import { createParticles } from '@/utils/animation';
  import { uiStore, showToast } from '@/stores/ui';
  import { feedStore } from '@/stores/feed';
  import Avatar from '@/components/common/Avatar.svelte';
  import Tag from '@/components/common/Tag.svelte';
  
  export let post: Post;
  export let showFullContent = false;
  
  let isLikeAnimating = false;
  let likeCountEl: HTMLElement;
  
  function goToDetail() {
    navigate(`/post/${post.id}`);
  }
  
  function goToProfile(e: Event) {
    e.stopPropagation();
    navigate(`/profile/${post.userId}`);
  }
  
  function openImage(index: number) {
    uiStore.openImagePreview(post.images, index);
  }
  
  async function handleLike(e: Event) {
    e.stopPropagation();
    if (isLikeAnimating) return;
    
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    isLikeAnimating = true;
    
    if (!post.isLiked) {
      createParticles(document.body, x, y, 8);
    }
    
    const oldCount = post.likes;
    post.isLiked = !post.isLiked;
    post.likes += post.isLiked ? 1 : -1;
    
    if (likeCountEl) {
      likeCountEl.style.transform = 'scale(1.2)';
      setTimeout(() => {
        if (likeCountEl) likeCountEl.style.transform = 'scale(1)';
      }, 150);
    }
    
    try {
      await feedStore.likePost(post.id);
    } catch (error) {
      post.isLiked = !post.isLiked;
      post.likes = oldCount;
      showToast('点赞失败，请重试', 'error');
    } finally {
      setTimeout(() => {
        isLikeAnimating = false;
      }, 300);
    }
  }
  
  async function handleCollect(e: Event) {
    e.stopPropagation();
    try {
      await feedStore.collectPost(post.id);
      post.isCollected = !post.isCollected;
      showToast(post.isCollected ? '已收藏' : '已取消收藏', 'success');
    } catch (error) {
      showToast('操作失败，请重试', 'error');
    }
  }
  
  function handleShare(e: Event) {
    e.stopPropagation();
    showToast('分享功能开发中~', 'info');
  }
  
  function handleMore(e: Event) {
    e.stopPropagation();
    showToast('更多功能开发中~', 'info');
  }
</script>

<article class="card mb-4 cursor-pointer overflow-hidden" on:click={goToDetail}>
  <div class="p-4 sm:p-5">
    <div class="flex items-start gap-3">
      <div class="cursor-pointer shrink-0" on:click={goToProfile}>
        <Avatar src={post.user.avatar} alt={post.user.username} size="md" verified={post.user.isVerified} />
      </div>
      
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2 min-w-0">
            <span class="font-bold text-gray-800 truncate hover:text-primary-500 transition-colors" on:click={goToProfile}>
              {post.user.username}
            </span>
            {#if post.visibility === 'friends'}
              <Tag variant="soft" size="sm">好友可见</Tag>
            {/if}
          </div>
          <button class="p-2 -mr-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400" on:click={handleMore}>
            <MoreHorizontal size={20} />
          </button>
        </div>
        <div class="text-sm text-gray-500">{formatTime(post.createdAt)}</div>
      </div>
    </div>
    
    {#if post.content}
      <p class="mt-3 text-gray-700 leading-relaxed {!showFullContent && post.content.length > 150 ? 'line-clamp-3' : ''}">
        {post.content}
      </p>
    {/if}
    
    {#if post.images.length > 0}
      <div class="mt-3 grid gap-2 {post.images.length === 1 ? 'grid-cols-1' : post.images.length === 2 ? 'grid-cols-2' : post.images.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}">
        {#each post.images.slice(0, 4) as img, i}
          <div 
            class="relative aspect-square rounded-2xl overflow-hidden bg-cream-100 group cursor-pointer"
            on:click={(e) => { e.stopPropagation(); openImage(i); }}
          >
            <img 
              src={img} 
              alt="" 
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 image-fade-in"
              loading="lazy"
            />
            {#if i === 3 && post.images.length > 4}
              <div class="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span class="text-white text-2xl font-bold">+{post.images.length - 4}</span>
              </div>
            {/if}
          </div>
        {/each}
      </div>
    {/if}
    
    {#if post.catTags.length > 0}
      <div class="mt-3 flex flex-wrap gap-2">
        {#each post.catTags as cat}
          <div class="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-sakura-300/50 to-primary-100 rounded-full">
            <img src={cat.avatar} alt="" class="w-5 h-5 rounded-full object-cover" />
            <span class="text-sm font-medium text-gray-700">{cat.name}</span>
            <span class="text-xs text-gray-500">· {cat.breed} · {formatAge(cat.age)}</span>
          </div>
        {/each}
      </div>
    {/if}
    
    {#if post.topics.length > 0}
      <div class="mt-3 flex flex-wrap gap-2">
        {#each post.topics as topic}
          <span class="text-sm text-primary-500 hover:text-primary-600 font-medium cursor-pointer">
            #{topic}
          </span>
        {/each}
      </div>
    {/if}
    
    <div class="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
      <button 
        class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-red-50 transition-all duration-200 group"
        on:click={handleLike}
      >
        <Heart 
          size={22} 
          class={`transition-all duration-300 {post.isLiked ? 'text-red-500 fill-red-500 animate-heart-beat' : 'text-gray-400 group-hover:text-red-400'} {isLikeAnimating ? 'scale-125' : ''}`}
        />
        <span 
          bind:this={likeCountEl}
          class={`transition-all duration-200 {post.isLiked ? 'text-red-500 font-medium' : 'text-gray-500'}`}
        >
          {formatNumber(post.likes)}
        </span>
      </button>
      
      <button 
        class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-primary-50 transition-all duration-200 group"
        on:click={(e) => { e.stopPropagation(); goToDetail(); }}
      >
        <MessageCircle size={22} class="text-gray-400 group-hover:text-primary-400 transition-colors" />
        <span class="text-gray-500 group-hover:text-primary-500 transition-colors">{formatNumber(post.comments)}</span>
      </button>
      
      <button 
        class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-green-50 transition-all duration-200 group"
        on:click={handleShare}
      >
        <Share2 size={22} class="text-gray-400 group-hover:text-green-400 transition-colors" />
        <span class="text-gray-500 group-hover:text-green-500 transition-colors">{formatNumber(post.shares)}</span>
      </button>
      
      <button 
        class="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-yellow-50 transition-all duration-200 group"
        on:click={handleCollect}
      >
        <Bookmark 
          size={22} 
          class={`transition-colors ${post.isCollected ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400 group-hover:text-yellow-400'}`}
        />
      </button>
    </div>
  </div>
</article>

<style>
  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
