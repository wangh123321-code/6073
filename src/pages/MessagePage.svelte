<script lang="ts">
  import { onMount } from 'svelte';
  import { navigate } from 'svelte-routing';
  import { ArrowLeft, Heart, MessageCircle, UserPlus, Bell, Check } from 'lucide-svelte';
  import type { User } from '@/types';
  import { formatTime } from '@/utils/format';
  import { ui } from '@/stores/ui';
  import Avatar from '@/components/common/Avatar.svelte';
  import EmptyState from '@/components/common/EmptyState.svelte';

  interface MessageItem {
    id: string;
    type: 'like' | 'comment' | 'follow' | 'system';
    user: User;
    content: string;
    postId?: string;
    postPreview?: string;
    createdAt: Date;
    read: boolean;
  }

  let activeTab = 'all';
  let messages: MessageItem[] = [];
  let loading = true;

  const tabs = [
    { id: 'all', name: '全部', icon: Bell },
    { id: 'like', name: '点赞', icon: Heart },
    { id: 'comment', name: '评论', icon: MessageCircle },
    { id: 'follow', name: '关注', icon: UserPlus },
  ];

  function generateMockMessages(): MessageItem[] {
    const mockUsers: User[] = Array.from({ length: 10 }, (_, i) => ({
      id: `user_${i + 1}`,
      username: `catlover${i + 1}`,
      nickname: `猫咪爱好者${i + 1}`,
      avatar: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20avatar%20${i + 1}&image_size=square`,
      verified: i < 3,
      bio: '',
      followersCount: Math.floor(Math.random() * 1000),
      followingCount: Math.floor(Math.random() * 500),
      postsCount: Math.floor(Math.random() * 100),
      isFollowing: false,
    }));

    const types: ('like' | 'comment' | 'follow' | 'system')[] = ['like', 'comment', 'follow', 'system'];
    const contents = [
      '赞了你的动态',
      '评论了你的动态："太可爱了！"',
      '关注了你',
      '回复了你的评论',
      '系统通知：你的动态上热门了！',
    ];

    return Array.from({ length: 15 }, (_, i) => ({
      id: `msg_${i}`,
      type: types[i % 4],
      user: mockUsers[i % 10],
      content: contents[i % 5],
      postId: i % 3 === 0 ? `post_${i}` : undefined,
      postPreview: i % 3 === 0 ? 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20preview&image_size=square' : undefined,
      createdAt: new Date(Date.now() - i * 3600000 * Math.random() * 24),
      read: i > 5,
    }));
  }

  async function loadMessages() {
    loading = true;
    await new Promise(resolve => setTimeout(resolve, 800));
    messages = generateMockMessages();
    loading = false;
  }

  function markAllRead() {
    messages = messages.map(msg => ({ ...msg, read: true }));
    ui.showToast('已全部标记为已读', 'success');
  }

  function goToPost(postId?: string) {
    if (postId) {
      navigate(`/post/${postId}`);
    }
  }

  function goToProfile(userId: string) {
    navigate(`/profile/${userId}`);
  }

  function goBack() {
    navigate(-1 as unknown as string);
  }

  $: filteredMessages = activeTab === 'all' 
    ? messages 
    : messages.filter(msg => msg.type === activeTab);

  $: unreadCount = messages.filter(m => !m.read).length;

  onMount(() => {
    loadMessages();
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
    <h1 class="text-xl font-bold text-gray-800">消息通知</h1>
    <div class="flex-1" />
    {#if unreadCount > 0}
      <button 
        class="text-sm text-primary-500 hover:text-primary-600 transition-colors"
        on:click={markAllRead}
      >
        全部已读
      </button>
    {/if}
  </div>

  <div class="card overflow-hidden">
    <div class="flex border-b border-gray-100 overflow-x-auto">
      {#each tabs as tab}
        <button 
          class="flex items-center gap-1.5 px-4 py-3 font-medium whitespace-nowrap transition-colors border-b-2"
          class:text-primary-500={activeTab === tab.id}
          class:text-gray-500={activeTab !== tab.id}
          class:border-primary-500={activeTab === tab.id}
          class:border-transparent={activeTab !== tab.id}
          on:click={() => activeTab = tab.id}
        >
          <svelte:component this={tab.icon} size={16} />
          <span>{tab.name}</span>
          {#if tab.id === 'all' && unreadCount > 0}
            <span class="text-xs px-1.5 py-0.5 bg-primary-500 text-white rounded-full min-w-[20px] text-center">
              {unreadCount}
            </span>
          {/if}
        </button>
      {/each}
    </div>

    <div class="divide-y divide-gray-50">
      {#if loading}
        {#each [1, 2, 3, 4, 5] as _}
          <div class="p-4 animate-pulse">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 bg-gray-200 rounded-full" />
              <div class="flex-1 space-y-2">
                <div class="h-4 bg-gray-200 rounded w-3/4" />
                <div class="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          </div>
        {/each}
      {:else if filteredMessages.length > 0}
        {#each filteredMessages as msg}
          <button 
            type="button"
            class="w-full text-left p-4 hover:bg-cream-50 transition-colors cursor-pointer relative"
            style={!msg.read ? 'background-color: rgba(255, 159, 105, 0.1);' : ''}
            on:click={() => goToPost(msg.postId)}
          >
            {#if !msg.read}
              <div class="absolute left-2 top-5 w-2 h-2 bg-primary-500 rounded-full" />
            {/if}
            
            <div class="flex items-start gap-3 pl-2">
              <button on:click|stopPropagation={() => goToProfile(msg.user.id)}>
                <Avatar src={msg.user.avatar} name={msg.user.nickname} size={40} />
              </button>
              
              <div class="flex-1 min-w-0">
                <div class="flex items-start gap-2">
                  <button 
                    class="font-medium text-gray-800 hover:text-primary-500 transition-colors truncate"
                    on:click|stopPropagation={() => goToProfile(msg.user.id)}
                  >
                    {msg.user.nickname}
                  </button>
                  {#if msg.type === 'like'}
                    <Heart size={14} class="text-primary-500 flex-shrink-0" fill="#FF9F69" />
                  {:else if msg.type === 'comment'}
                    <MessageCircle size={14} class="text-mint-500 flex-shrink-0" />
                  {:else if msg.type === 'follow'}
                    <UserPlus size={14} class="text-sakura-500 flex-shrink-0" />
                  {:else}
                    <Bell size={14} class="text-primary-500 flex-shrink-0" />
                  {/if}
                </div>
                <p class="text-sm text-gray-600 mt-0.5 line-clamp-2">{msg.content}</p>
                <p class="text-xs text-gray-400 mt-1">{formatTime(msg.createdAt)}</p>
              </div>
              
              {#if msg.postPreview}
                <img 
                  src={msg.postPreview} 
                  alt="" 
                  class="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                />
              {/if}
            </div>
          </button>
        {/each}
      {:else}
        <EmptyState 
          icon="🔔" 
          title="暂无消息" 
          description="快去和铲屎官们互动吧~"
          class="py-12"
        />
      {/if}
    </div>
  </div>
</div>
