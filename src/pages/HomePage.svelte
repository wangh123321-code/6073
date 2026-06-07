<script lang="ts">
  import { onMount } from 'svelte';
  import VirtualFeed from '@/components/feed/VirtualFeed.svelte';
  import FeedTabs from '@/components/feed/FeedTabs.svelte';
  import { feedStore, type FeedType } from '@/stores/feed';
  import Button from '@/components/common/Button.svelte';
  import { navigate } from 'svelte-routing';
  import { Plus } from 'lucide-svelte';
  import { currentUser } from '@/stores/user';

  let activeTab: FeedType = 'recommend';

  function handleTabChange(tab: FeedType) {
    activeTab = tab;
    feedStore.refresh(tab);
  }

  function handlePublish() {
    if (!$currentUser.isLoggedIn) {
      navigate('/');
      return;
    }
    navigate('/post');
  }

  onMount(() => {
    feedStore.loadMore(activeTab);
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

  <VirtualFeed feedType={activeTab} />
</div>
