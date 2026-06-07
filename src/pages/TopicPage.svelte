<script lang="ts">
  import { onMount } from 'svelte';
  import { navigate } from 'svelte-routing';
  import { Hash, TrendingUp, BookmarkPlus, Check, Search } from 'lucide-svelte';
  import type { Topic, TopicCategory } from '@/types';
  import { formatNumber } from '@/utils/format';
  import { getTopicList, followTopic } from '@/services/topic';
  import { ui } from '@/stores/ui';
  import { currentUser } from '@/stores/user';
  import Input from '@/components/common/Input.svelte';
  import Tag from '@/components/common/Tag.svelte';
  import Skeleton from '@/components/common/Skeleton.svelte';
  import Button from '@/components/common/Button.svelte';

  let categories: TopicCategory[] = [];
  let topics: Topic[] = [];
  let activeCategory: string | null = null;
  let searchKeyword = '';
  let loading = true;
  let followingTopics = new Set<string>();

  async function loadTopics() {
    loading = true;
    try {
      const result = await getTopicList(activeCategory || undefined);
      categories = result.categories;
      topics = result.list;
    } catch (error) {
      ui.showToast('加载话题失败', 'error');
    } finally {
      loading = false;
    }
  }

  async function handleFollowTopic(topic: Topic, e: Event) {
    e.stopPropagation();
    
    if (!$currentUser.isLoggedIn) {
      ui.showToast('请先登录', 'warning');
      return;
    }

    const wasFollowing = followingTopics.has(topic.id);
    if (wasFollowing) {
      followingTopics.delete(topic.id);
    } else {
      followingTopics.add(topic.id);
    }

    try {
      const result = await followTopic(topic.id);
      if (result.isFollowed) {
        followingTopics.add(topic.id);
        ui.showToast('已订阅话题', 'success');
      } else {
        followingTopics.delete(topic.id);
        ui.showToast('已取消订阅', 'success');
      }
    } catch (error) {
      if (wasFollowing) {
        followingTopics.add(topic.id);
      } else {
        followingTopics.delete(topic.id);
      }
      ui.showToast('操作失败', 'error');
    }
  }

  function goToTopicDetail(topic: Topic) {
    navigate(`/topic/${topic.id}`);
  }

  function selectCategory(category: string | null) {
    activeCategory = category;
    loadTopics();
  }

  $: filteredTopics = topics.filter(topic => 
    topic.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
    topic.description?.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  onMount(() => {
    loadTopics();
  });
</script>

<div class="space-y-6">
  <div>
    <h1 class="text-2xl font-bold text-gray-800">话题广场</h1>
    <p class="text-gray-500 text-sm mt-1">发现有趣的猫咪话题~</p>
  </div>

  <Input 
    bind:value={searchKeyword}
    placeholder="搜索话题..."
    leftIcon={Search}
  />

  <div class="card p-6">
    <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
      <Hash size={18} class="text-primary-500" />
      话题分类
    </h3>
    <div class="flex flex-wrap gap-2">
      <button 
        class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
        class:bg-primary-500={!activeCategory}
        class:text-white={!activeCategory}
        class:bg-gray-100={activeCategory}
        class:text-gray-600={activeCategory}
        on:click={() => selectCategory(null)}
      >
        全部
      </button>
      {#each categories as category}
        <button 
          class="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
          class:bg-primary-500={activeCategory === category.id}
          class:text-white={activeCategory === category.id}
          class:bg-gray-100={activeCategory !== category.id}
          class:text-gray-600={activeCategory !== category.id}
          on:click={() => selectCategory(category.id)}
        >
          {category.icon} {category.name}
        </button>
      {/each}
    </div>
  </div>

  <div class="card p-6">
    <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
      <TrendingUp size={18} class="text-primary-500" />
      热门话题
    </h3>
    
    {#if loading}
      <div class="space-y-4">
        {#each [1, 2, 3, 4, 5] as _}
          <div class="flex items-center gap-4">
            <Skeleton width={48} height={48} rounded="2xl" />
            <div class="flex-1 space-y-2">
              <Skeleton width={150} height={16} />
              <Skeleton width={200} height={12} />
            </div>
            <Skeleton width={80} height={32} rounded="full" />
          </div>
        {/each}
      </div>
    {:else}
      <div class="space-y-4">
        {#each filteredTopics as topic, i}
          <button 
            type="button"
            class="w-full text-left flex items-center gap-4 p-4 rounded-2xl hover:bg-cream-50 transition-colors cursor-pointer group"
            on:click={() => goToTopicDetail(topic)}
          >
            <div class="relative">
              <div class="w-12 h-12 bg-gradient-to-br from-primary-400 to-sakura-400 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                {i + 1}
              </div>
              {#if i < 3}
                <div class="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                  <TrendingUp size={12} class="text-white" />
                </div>
              {/if}
            </div>
            
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <h4 class="font-semibold text-gray-800 group-hover:text-primary-500 transition-colors">
                  #{topic.name}
                </h4>
                {#if topic.isHot}
                  <Tag variant="filled" size="sm">🔥 热门</Tag>
                {/if}
              </div>
              {#if topic.description}
                <p class="text-sm text-gray-500 mt-1 line-clamp-1">{topic.description}</p>
              {/if}
              <p class="text-xs text-gray-400 mt-1">
                {formatNumber(topic.postsCount)} 条动态 · {formatNumber(topic.followersCount)} 人订阅
              </p>
            </div>
            
            <Button 
              variant={followingTopics.has(topic.id) ? 'secondary' : 'outline'}
              size="sm"
              on:click={(e) => handleFollowTopic(topic, e)}
            >
              <div class="flex items-center gap-1">
                {#if followingTopics.has(topic.id)}
                  <Check size={14} />
                  <span>已订阅</span>
                {:else}
                  <BookmarkPlus size={14} />
                  <span>订阅</span>
                {/if}
              </div>
            </Button>
          </button>
        {/each}
      </div>
    {/if}
  </div>
</div>
