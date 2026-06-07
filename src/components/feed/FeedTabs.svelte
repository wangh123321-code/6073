<script lang="ts">
  import type { FeedStore } from '@/stores/feed';
  
  export let activeTab: 'follow' | 'recommend' = 'recommend';
  export let feedStore: any;
  
  function switchTab(tab: 'follow' | 'recommend') {
    activeTab = tab;
    feedStore.setType(tab);
    feedStore.refresh();
  }
</script>

<div class="flex gap-1 p-1 bg-white rounded-2xl shadow-sm mb-4">
  <button
    class="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 {activeTab === 'follow' ? 'bg-gradient-to-r from-primary-400 to-primary-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-cream-50'}"
    on:click={() => switchTab('follow')}
  >
    <span class="flex items-center justify-center gap-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      关注
    </span>
  </button>
  <button
    class="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-300 {activeTab === 'recommend' ? 'bg-gradient-to-r from-primary-400 to-primary-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700 hover:bg-cream-50'}"
    on:click={() => switchTab('recommend')}
  >
    <span class="flex items-center justify-center gap-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      推荐
    </span>
  </button>
</div>
