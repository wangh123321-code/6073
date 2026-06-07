<script lang="ts">
  import { onMount, createEventDispatcher } from 'svelte';
  import { Smile, Image, Send } from 'lucide-svelte';
  import type { Comment, User } from '@/types';
  import { getComments, createComment } from '@/services/comment';
  import { showToast } from '@/stores/ui';
  import { currentUser } from '@/stores/user';
  import CommentItem from './CommentItem.svelte';
  import Avatar from '@/components/common/Avatar.svelte';
  import EmptyState from '@/components/common/EmptyState.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';
  
  export let postId: string;
  
  const dispatch = createEventDispatcher();
  
  let comments: Comment[] = [];
  let loading = true;
  let newComment = '';
  let replyTo: Comment | null = null;
  let showEmojiPicker = false;
  
  const emojis = ['😀', '😂', '🥰', '😍', '🤣', '😊', '🥺', '😭', '😤', '🤔', '👍', '👏', '🎉', '❤️', '🔥', '✨', '💯', '🐱', '🐈', '🐾'];
  
  async function loadComments() {
    loading = true;
    try {
      comments = await getComments(postId);
    } catch (error) {
      showToast('加载评论失败', 'error');
    } finally {
      loading = false;
    }
  }
  
  async function submitComment() {
    if (!newComment.trim()) return;
    if (!$currentUser) {
      showToast('请先登录', 'error');
      return;
    }
    
    try {
      const comment = await createComment({
        postId,
        parentId: replyTo?.id,
        replyToUserId: replyTo?.userId,
        content: newComment.trim(),
        images: [],
      });
      
      if (!replyTo) {
        comments = [comment, ...comments];
      } else {
        await loadComments();
      }
      
      newComment = '';
      replyTo = null;
      showEmojiPicker = false;
      
      dispatch('commentAdded', comment);
      showToast('评论成功', 'success');
    } catch (error) {
      showToast('评论失败，请重试', 'error');
    }
  }
  
  function insertEmoji(emoji: string) {
    newComment += emoji;
  }
  
  function handleReply(comment: Comment) {
    replyTo = comment;
    newComment = `@${comment.user.username} `;
  }
  
  function cancelReply() {
    replyTo = null;
    newComment = '';
  }
  
  onMount(() => {
    loadComments();
  });
</script>

<div class="bg-white rounded-3xl p-4 sm:p-6">
  <h3 class="text-lg font-bold text-gray-800 mb-4">
    评论 <span class="text-primary-500">({comments.length})</span>
  </h3>
  
  {#if $currentUser}
    <div class="mb-6">
      {#if replyTo}
        <div class="flex items-center gap-2 mb-2 px-3 py-2 bg-cream-50 rounded-xl">
          <span class="text-sm text-gray-500">回复</span>
          <span class="text-sm font-medium text-primary-500">@{replyTo.user.username}</span>
          <button class="ml-auto text-gray-400 hover:text-gray-600" on:click={cancelReply}>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      {/if}
      
      <div class="flex gap-3">
        <Avatar src={$currentUser.avatar} alt="" size="sm" />
        <div class="flex-1">
          <div class="relative">
            <textarea
              bind:value={newComment}
              placeholder="说点什么..."
              rows={2}
              class="w-full px-4 py-3 bg-cream-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-primary-300 focus:bg-white transition-all duration-200 resize-none"
              on:keydown={(e) => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                  e.preventDefault();
                  submitComment();
                }
              }}
            />
            <div class="absolute right-3 bottom-3 text-xs text-gray-400">
              Ctrl+Enter 发送
            </div>
          </div>
          
          <div class="flex items-center justify-between mt-2">
            <div class="flex items-center gap-2 relative">
              <button 
                class="p-2 rounded-full hover:bg-cream-100 text-gray-400 hover:text-primary-400 transition-colors"
                on:click={() => showEmojiPicker = !showEmojiPicker}
              >
                <Smile size={20} />
              </button>
              <button class="p-2 rounded-full hover:bg-cream-100 text-gray-400 hover:text-primary-400 transition-colors">
                <Image size={20} />
              </button>
              
              {#if showEmojiPicker}
                <div class="absolute bottom-full left-0 mb-2 p-3 bg-white rounded-2xl shadow-lg border border-gray-100 grid grid-cols-10 gap-2 z-10">
                  {#each emojis as emoji}
                    <button 
                      class="text-xl hover:bg-cream-50 rounded-lg p-1 transition-colors"
                      on:click={() => insertEmoji(emoji)}
                    >
                      {emoji}
                    </button>
                  {/each}
                </div>
              {/if}
            </div>
            
            <button
              class="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-primary-400 to-primary-500 text-white rounded-2xl font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
              on:click={submitComment}
              disabled={!newComment.trim()}
            >
              <Send size={18} />
              <span>发送</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
  
  {#if loading}
    <div class="space-y-4">
      {#each { length: 5 } as _}
        <div class="flex gap-3">
          <Skeleton width="w-10" height="h-10" rounded="rounded-full" />
          <div class="flex-1 space-y-2">
            <div class="flex gap-2">
              <Skeleton width="w-24" height="h-4" />
              <Skeleton width="w-16" height="h-4" />
            </div>
            <Skeleton height="h-5" />
            <Skeleton width="w-32" height="h-4" />
          </div>
        </div>
      {/each}
    </div>
  {:else if comments.length === 0}
    <EmptyState 
      emoji="💬" 
      title="还没有评论" 
      description="快来抢沙发，发表第一条评论吧~"
    />
  {:else}
    <div class="divide-y divide-gray-50">
      {#each comments as comment}
        <CommentItem {comment} on:reply={handleReply} />
      {/each}
    </div>
  {/if}
</div>
