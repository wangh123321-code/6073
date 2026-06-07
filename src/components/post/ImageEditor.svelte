<script lang="ts">
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';
  import { X, RotateCw, FlipHorizontal, Check, ChevronLeft, ChevronRight } from 'lucide-svelte';
  import { FILTERS, type FilterOption, applyFilter } from '@/utils/image';
  
  export let imageSrc: string;
  
  const dispatch = createEventDispatcher();
  
  let canvasRef: HTMLCanvasElement;
  let selectedFilter = FILTERS[0];
  let applyingFilter = false;
  let processedImage: string | null = null;
  
  async function selectFilter(filter: FilterOption) {
    selectedFilter = filter;
    applyingFilter = true;
    try {
      processedImage = await applyFilter(imageSrc, filter.filter);
    } finally {
      applyingFilter = false;
    }
  }
  
  function rotateImage() {
    dispatch('rotate');
  }
  
  function flipImage() {
    dispatch('flip');
  }
  
  function confirm() {
    dispatch('confirm', processedImage || imageSrc);
  }
  
  function cancel() {
    dispatch('cancel');
  }
  
  $: displayImage = processedImage || imageSrc;
</script>

<div class="fixed inset-0 z-50 bg-black/95 flex flex-col">
  <div class="flex items-center justify-between px-4 py-3">
    <button class="p-2 text-white/80 hover:text-white transition-colors" on:click={cancel}>
      <X size={24} />
    </button>
    <h3 class="text-white font-medium">编辑图片</h3>
    <button 
      class="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors disabled:opacity-50"
      on:click={confirm}
      disabled={applyingFilter}
    >
      <Check size={18} />
      完成
    </button>
  </div>
  
  <div class="flex-1 flex items-center justify-center p-4 overflow-hidden">
    <div class="relative">
      {#if applyingFilter}
        <div class="absolute inset-0 flex items-center justify-center bg-black/50 z-10 rounded-2xl">
          <div class="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        </div>
      {/if}
      <img 
        src={displayImage} 
        alt="" 
        class="max-w-full max-h-[60vh] object-contain rounded-2xl"
        style="filter: {selectedFilter.filter === 'none' ? 'none' : selectedFilter.filter};"
      />
    </div>
  </div>
  
  <div class="bg-gray-900/50 backdrop-blur-md">
    <div class="flex items-center justify-center gap-4 py-4 border-b border-white/10">
      <button 
        class="flex flex-col items-center gap-1 px-4 py-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        on:click={rotateImage}
      >
        <RotateCw size={22} />
        <span class="text-xs">旋转</span>
      </button>
      <button 
        class="flex flex-col items-center gap-1 px-4 py-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
        on:click={flipImage}
      >
        <FlipHorizontal size={22} />
        <span class="text-xs">翻转</span>
      </button>
    </div>
    
    <div class="py-4 px-4 overflow-x-auto">
      <div class="flex gap-3 min-w-max">
        {#each FILTERS as filter}
          <button
            class="flex flex-col items-center gap-2 transition-all {selectedFilter.id === filter.id ? 'scale-110' : 'opacity-70 hover:opacity-100'}"
            on:click={() => selectFilter(filter)}
          >
            <div class="w-16 h-16 rounded-xl overflow-hidden border-2 {selectedFilter.id === filter.id ? 'border-primary-400' : 'border-transparent'}">
              <img 
                src={imageSrc} 
                alt="" 
                class="w-full h-full object-cover"
                style="filter: {filter.filter === 'none' ? 'none' : filter.filter};"
                loading="lazy"
              />
            </div>
            <span class="text-xs text-white/80 whitespace-nowrap">{filter.name}</span>
          </button>
        {/each}
      </div>
    </div>
  </div>
</div>
