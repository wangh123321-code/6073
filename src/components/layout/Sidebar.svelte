<script lang="ts">
  import { navigate } from 'svelte-routing';
  import { getHotTopics } from '@/services/topic';
  import type { Topic } from '@/types';
  import { onMount } from 'svelte';
  import { TrendingUp, Users, Bookmark, Heart, Settings } from 'lucide-svelte';
  import Tag from '@/components/common/Tag.svelte';
  import Avatar from '@/components/common/Avatar.svelte';
  import { currentUser } from '@/stores/user';
  import { uiStore } from '@/stores/ui';
  
  let hotTopics: Topic[] = [];
  let loading = true;
  
  onMount(async () => {
    try {
      hotTopics = await getHotTopics(6);
    } finally {
      loading = false;
    }
  });
  
  function goToTopic(topicId: string) {
    navigate(`/topic/${topicId}`);
  }
  
  function goToProfile() {
    if ($currentUser) {
      navigate(`/profile/${$currentUser.id}`);
    }
  }
  
  function goToCollections() {
    if ($currentUser) {
      navigate(`/profile/${$currentUser.id}/collections`);
    }
  }
</script>

<aside class="hidden lg:block w-72 shrink-0">
  <div class="sticky top-24 space-y-6">
    {#if $currentUser}
      <div class="card p-5">
        <div class="flex items-center gap-4 mb-4">
          <Avatar src={$currentUser.avatar} alt={$currentUser.username} size="lg" verified={$currentUser.isVerified} />
          <div class="flex-1 min-w-0">
            <h3 class="font-bold text-gray-800 truncate">{$currentUser.username}</h3>
            <p class="text-sm text-gray-500 truncate">{$currentUser.bio}</p>
          </div>
        </div>
        <div class="flex justify-around text-center">
          <button type="button" class="cursor-pointer hover:text-primary-500 transition-colors" on:click={goToProfile}>
            <div class="font-bold text-gray-800">{$currentUser.followersCount}</div>
            <div class="text-xs text-gray-500">粉丝</div>
          </button>
          <div class="cursor-pointer hover:text-primary-500 transition-colors">
            <div class="font-bold text-gray-800">{$currentUser.followingCount}</div>
            <div class="text-xs text-gray-500">关注</div>
          </div>
          <button type="button" class="cursor-pointer hover:text-primary-500 transition-colors" on:click={goToCollections}>
            <div class="font-bold text-gray-800">{$currentUser.cats.length}</div>
            <div class="text-xs text-gray-500">猫咪</div>
          </button>
        </div>
      </div>
    {/if}
    
    <div class="space-y-2">
      <button class="w-full nav-link" on:click={goToProfile}>
        <Users size={20} />
        <span>个人主页</span>
      </button>
      <button class="w-full nav-link" on:click={goToCollections}>
        <Bookmark size={20} />
        <span>我的收藏</span>
      </button>
      <button class="w-full nav-link">
        <Heart size={20} />
        <span>我的点赞</span>
      </button>
      <button class="w-full nav-link">
        <Settings size={20} />
        <span>设置</span>
      </button>
    </div>
    
    <div class="card p-5">
      <div class="flex items-center gap-2 mb-4">
        <TrendingUp class="text-primary-500" size={20} />
        <h3 class="font-bold text-gray-800">热门话题</h3>
      </div>
      {#if loading}
        <div class="space-y-3">
          {#each { length: 5 } as _}
            <div class="skeleton h-6 w-full rounded-lg" />
          {/each}
        </div>
      {:else}
        <div class="space-y-3">
          {#each hotTopics as topic}
            <button
              class="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-cream-50 transition-colors text-left"
              on:click={() => goToTopic(topic.id)}
            >
              <img src={topic.cover} alt="" class="w-10 h-10 rounded-xl object-cover" />
              <div class="flex-1 min-w-0">
                <div class="font-medium text-gray-800 truncate text-sm">{topic.name}</div>
                <div class="text-xs text-gray-500">{topic.postsCount} 条动态</div>
              </div>
            </button>
          {/each}
        </div>
      {/if}
      <button class="w-full mt-4 text-sm text-primary-500 hover:text-primary-600 font-medium" on:click={() => navigate('/topic')}>
        查看全部 →
      </button>
    </div>
    
    <div class="card p-5">
      <h3 class="font-bold text-gray-800 mb-3">🐾 你知道吗？</h3>
      <p class="text-sm text-gray-600 leading-relaxed">
        猫咪的呼噜声频率在25-150赫兹之间，这个频率有助于促进骨骼愈合和缓解疼痛。所以当你家猫主子在你身边呼噜时，它其实是在帮你疗伤哦~
      </p>
    </div>
  </div>
</aside>
