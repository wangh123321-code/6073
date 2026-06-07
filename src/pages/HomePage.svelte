<script lang="ts">
  import { onMount } from 'svelte';
  import VirtualFeed from '@/components/feed/VirtualFeed.svelte';
  import FeedTabs from '@/components/feed/FeedTabs.svelte';
  import { feedStore, followedFeedStore, type FeedType } from '@/stores/feed';
  import Button from '@/components/common/Button.svelte';
  import { navigate } from 'svelte-routing';
  import { Plus } from 'lucide-svelte';
  import { currentUser } from '@/stores/user';

  let activeTab: FeedType = 'recommend';

  $: currentStore = activeTab === 'follow' ? followedFeedStore : feedStore;
  $: posts = $currentStore.posts;
  $: loading = $currentStore.loading;
  $: hasMore = $currentStore.hasMore;
  $: refreshing = $currentStore.refreshing;

  function handleTabChange(tab: FeedType) {
    activeTab = tab;
    currentStore.setType(tab);
    currentStore.refresh();
  }

  function handlePublish() {
    if (!$currentUser.isLoggedIn) {
      navigate('/');
      return;
    }
    navigate('/post');
  }

  function handleLoadMore() {
    currentStore.loadMore();
  }

  function handleRefresh() {
    currentStore.refresh();
  }

  onMount(() => {
    currentStore.setType(activeTab);
    if ($currentStore.posts.length === 0) {
      currentStore.loadMore();
    }
  });
</script>

<div class="space-y-6">
  <div class="flex items-center justify-between">
    <div>
      <h1 class="text-2xl font-bold text-gray-800">喵圈动态</h1>
      <p class="text-gray-500 text-sm mt-1">看看今天又有哪些小可爱~</p>
    </div>
    <Button variant="primary" on:click={handlePublish}>
      <div class="flex items-center gap-1">
        <Plus size={18} />
        <span>发布动态</span>
      </div>
    </Button>
  </div>

  <FeedTabs {activeTab} on:change={(e) => handleTabChange(e.detail)} />

  <VirtualFeed 
    {posts} 
    {loading} 
    {hasMore} 
    {refreshing}
    on:loadMore={handleLoadMore}
    on:refresh={handleRefresh}
  />
</div>
