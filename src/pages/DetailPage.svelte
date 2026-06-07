<script lang="ts">
  import { onMount } from 'svelte';
  import { navigate } from 'svelte-routing';
  import { ArrowLeft, Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-svelte';
  import type { Post } from '@/types';
  import { formatTime, formatNumber, formatAge } from '@/utils/format';
  import { createParticles } from '@/utils/animation';
  import { getPostDetail, likePost, collectPost } from '@/services/feed';
  import { sharePost } from '@/services/post';
  import { ui } from '@/stores/ui';
  import { currentUser } from '@/stores/user';
  import Avatar from '@/components/common/Avatar.svelte';
  import Tag from '@/components/common/Tag.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';
  import CommentSection from '@/components/comment/CommentSection.svelte';
  import Button from '@/components/common/Button.svelte';

  export let id: string = '';
  let postId = '';

  let post: Post | null = null;
  let loading = true;
  let isLikeAnimating = false;
  let likeCountEl: HTMLElement;
  let activeImageIndex = 0;

  async function loadPost() {
    loading = true;
    try {
      post = await getPostDetail(postId);
    } catch (error) {
      ui.showToast('加载动态失败', 'error');
    } finally {
      loading = false;
    }
  }

  function openImage(index: number) {
    if (post) {
      ui.openImagePreview(post.images, index);
    }
  }

  async function handleLike(e: Event) {
    if (!post || isLikeAnimating) return;
    
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    isLikeAnimating = true;
    
    if (!post.isLiked) {
      createParticles(document.body, x, y, 12);
    }
    
    const oldCount = post.likes;
    const oldIsLiked = post.isLiked;
    post.isLiked = !post.isLiked;
    post.likes += post.isLiked ? 1 : -1;
    
    if (likeCountEl) {
      likeCountEl.style.transform = 'scale(1.3)';
      setTimeout(() => {
        if (likeCountEl) likeCountEl.style.transform = 'scale(1)';
      }, 150);
    }
    
    try {
      await likePost(post.id);
    } catch (error) {
      post.isLiked = oldIsLiked;
      post.likes = oldCount;
      ui.showToast('操作失败', 'error');
    } finally {
      isLikeAnimating = false;
    }
  }

  async function handleCollect() {
    if (!post) return;
    
    const oldIsCollected = post.isCollected;
    post.isCollected = !post.isCollected;
    
    try {
      await collectPost(post.id);
      ui.showToast(post.isCollected ? '已收藏' : '已取消收藏', 'success');
    } catch (error) {
      post.isCollected = oldIsCollected;
      ui.showToast('操作失败', 'error');
    }
  }

  async function handleShare() {
    if (!post) return;
    try {
      await sharePost(post.id);
      post.shares += 1;
      ui.showToast('分享成功！', 'success');
    } catch (error) {
      ui.showToast('分享失败', 'error');
    }
  }

  function goToProfile(userId: string) {
    navigate(`/profile/${userId}`);
  }

  function goBack() {
    window.history.back();
  }

  function goToTopic(topic: string) {
    navigate(`/topic/${encodeURIComponent(topic)}`);
  }

  $: if (id) {
    postId = id;
    loadPost();
  }

  onMount(() => {
    if (id) {
      postId = id;
      loadPost();
    }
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
    <h1 class="text-xl font-bold text-gray-800">动态详情</h1>
  </div>

  {#if loading}
    <div class="card p-6 space-y-4">
      <div class="flex items-center gap-3">
        <Skeleton width={48} height={48} rounded="full" />
        <div class="space-y-2">
          <Skeleton width={120} height={16} />
          <Skeleton width={80} height={12} />
        </div>
      </div>
      <Skeleton width="100%" height={24} />
      <Skeleton width="100%" height={300} rounded="2xl" />
      <div class="flex gap-4">
        <Skeleton width={60} height={20} />
        <Skeleton width={60} height={20} />
        <Skeleton width={60} height={20} />
      </div>
    </div>
  {:else if post}
    <div class="card p-6 space-y-4">
      <div class="flex items-start gap-3">
        <button on:click={() => goToProfile(post.userId)}>
          <Avatar src={post.user.avatar} name={post.user.username} size={48} verified={post.user.isVerified} />
        </button>
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <button 
              class="font-semibold text-gray-800 hover:text-primary-500 transition-colors"
              on:click={() => goToProfile(post.userId)}
            >
              {post.user.username}
            </button>
            {#if post.user.isVerified}
              <div class="w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" class="w-3 h-3">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
              </div>
            {/if}
          </div>
          <p class="text-xs text-gray-500">{formatTime(post.createdAt)}</p>
        </div>
        <button class="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <MoreHorizontal size={20} class="text-gray-400" />
        </button>
      </div>

      {#if post.content}
        <p class="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </p>
      {/if}

      {#if post.catTags && post.catTags.length > 0}
        <div class="flex flex-wrap gap-2">
          {#each post.catTags as tag}
            <div class="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-sakura-300/50 to-primary-100 rounded-full">
              <img src={tag.avatar} alt="" class="w-5 h-5 rounded-full object-cover" />
              <span class="text-sm font-medium text-gray-700">{tag.name}</span>
              <span class="text-xs text-gray-500">· {tag.breed}</span>
              {#if tag.age}
                <span class="text-xs text-gray-500">· {formatAge(tag.age)}</span>
              {/if}
            </div>
          {/each}
        </div>
      {/if}

      {#if post.images && post.images.length > 0}
        <div class={`grid gap-2 ${post.images.length === 1 ? 'grid-cols-1' : post.images.length <= 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {#each post.images as img, i}
            <div 
              class={`relative overflow-hidden rounded-2xl cursor-pointer group ${post.images.length === 1 ? 'aspect-auto max-h-[500px]' : 'aspect-square'}`}
              on:click={() => openImage(i)}
            >
              <img 
                src={img} 
                alt="" 
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 image-fade-in"
              />
            </div>
          {/each}
        </div>
      {/if}

      {#if post.topics && post.topics.length > 0}
        <div class="flex flex-wrap gap-2">
          {#each post.topics as tag}
            <Tag variant="soft" on:click={() => goToTopic(tag)}>
              #{tag}
            </Tag>
          {/each}
        </div>
      {/if}

      <div class="flex items-center justify-between pt-4 border-t border-gray-100">
        <button 
          class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 hover:bg-gray-50"
          class:text-primary-500={post.isLiked}
          class:text-gray-500={!post.isLiked}
          on:click={handleLike}
        >
          <Heart 
            size={22} 
            class="transition-transform duration-200"
            style={post.isLiked ? 'transform: scale(1.1);' : ''}
            fill={post.isLiked ? '#FF9F69' : 'none'} 
          />
          <span bind:this={likeCountEl} class="transition-transform duration-150 font-medium">
            {formatNumber(post.likes)}
          </span>
        </button>

        <div class="flex items-center gap-2 px-4 py-2 text-gray-500">
          <MessageCircle size={22} />
          <span>{formatNumber(post.comments)}</span>
        </div>

        <button 
          class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 hover:bg-gray-50"
          class:text-primary-500={post.isCollected}
          class:text-gray-500={!post.isCollected}
          on:click={handleCollect}
        >
          <Bookmark 
            size={22} 
            fill={post.isCollected ? '#FF9F69' : 'none'}
          />
          <span>收藏</span>
        </button>

        <button 
          class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 hover:bg-gray-50 text-gray-500"
          on:click={handleShare}
        >
          <Share2 size={22} />
          <span>{formatNumber(post.shares)}</span>
        </button>
      </div>
    </div>

    <div class="card p-6">
      <h3 class="font-semibold text-gray-800 mb-4">评论 ({post.comments})</h3>
      <CommentSection postId={post.id} />
    </div>
  {/if}
</div>
