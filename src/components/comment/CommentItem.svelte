<script lang="ts">
  import { Heart, Reply, MoreHorizontal } from 'lucide-svelte';
  import type { Comment } from '@/types';
  import { formatTime, formatNumber } from '@/utils/format';
  import { likeComment } from '@/services/comment';
  import { showToast } from '@/stores/ui';
  import Avatar from '@/components/common/Avatar.svelte';
  
  export let comment: Comment;
  export let depth = 0;
  
  let showReplies = depth < 2;
  let isLikeAnimating = false;
  
  async function handleLike() {
    if (isLikeAnimating) return;
    isLikeAnimating = true;
    
    const oldLiked = comment.isLiked;
    const oldCount = comment.likes;
    comment.isLiked = !comment.isLiked;
    comment.likes += comment.isLiked ? 1 : -1;
    
    try {
      await likeComment(comment.id);
    } catch (error) {
      comment.isLiked = oldLiked;
      comment.likes = oldCount;
      showToast('点赞失败，请重试', 'error');
    } finally {
      setTimeout(() => {
        isLikeAnimating = false;
      }, 300);
    }
  }
  
  function handleReply() {
    dispatch('reply', comment);
  }
  
  import { createEventDispatcher } from 'svelte';
  const dispatch = createEventDispatcher();
</script>

<div class="flex gap-3 py-3 animate-fade-in" style="padding-left: {depth * 24}px;">
  <Avatar src={comment.user.avatar} alt={comment.user.username} size="sm" verified={comment.user.isVerified} />
  
  <div class="flex-1 min-w-0">
    <div class="flex items-start justify-between gap-2">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="font-medium text-gray-800">{comment.user.username}</span>
        {#if comment.replyToUser}
          <span class="text-gray-400">回复</span>
          <span class="text-primary-500 font-medium">@{comment.replyToUser.username}</span>
        {/if}
        <span class="text-xs text-gray-400">{formatTime(comment.createdAt)}</span>
      </div>
      <button class="p-1 -mr-1 rounded-full hover:bg-gray-100 text-gray-400 transition-colors">
        <MoreHorizontal size={16} />
      </button>
    </div>
    
    <p class="mt-1 text-gray-700 leading-relaxed break-words">{comment.content}</p>
    
    {#if comment.images && comment.images.length > 0}
      <div class="mt-2 flex flex-wrap gap-2">
        {#each comment.images as img}
          <img src={img} alt="" class="w-24 h-24 rounded-xl object-cover cursor-pointer hover:opacity-90 transition-opacity" />
        {/each}
      </div>
    {/if}
    
    <div class="mt-2 flex items-center gap-4">
      <button 
        class="flex items-center gap-1 text-sm transition-colors {comment.isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}"
        on:click={handleLike}
      >
        <Heart 
          size={16} 
          class={`transition-all {comment.isLiked ? 'fill-red-500' : ''} {isLikeAnimating ? 'scale-125' : ''}`}
        />
        <span>{comment.likes > 0 ? formatNumber(comment.likes) : '赞'}</span>
      </button>
      
      <button 
        class="flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 transition-colors"
        on:click={handleReply}
      >
        <Reply size={16} />
        <span>回复</span>
      </button>
    </div>
    
    {#if comment.replies && comment.replies.length > 0}
      {#if depth >= 2 && !showReplies}
        <button 
          class="mt-2 text-sm text-primary-500 font-medium hover:text-primary-600 transition-colors"
          on:click={() => showReplies = true}
        >
          查看 {comment.repliesCount || comment.replies.length} 条回复 ↓
        </button>
      {:else}
        <div class="mt-2 space-y-1">
          {#each comment.replies as reply}
            <svelte:self comment={reply} depth={depth + 1} on:reply />
          {/each}
        </div>
      {/if}
    {/if}
  </div>
</div>
