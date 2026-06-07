<script lang="ts">
  import { uiStore } from '@/stores/ui';
  import { ChevronLeft, ChevronRight, X } from 'lucide-svelte';
  
  let startX = 0;
  let isDragging = false;
  
  function prev() {
    if ($uiStore.previewIndex > 0) {
      uiStore.setPreviewIndex($uiStore.previewIndex - 1);
    }
  }
  
  function next() {
    if ($uiStore.previewIndex < $uiStore.previewImages.length - 1) {
      uiStore.setPreviewIndex($uiStore.previewIndex + 1);
    }
  }
  
  function handleTouchStart(e: TouchEvent) {
    startX = e.touches[0].clientX;
    isDragging = true;
  }
  
  function handleTouchEnd(e: TouchEvent) {
    if (!isDragging) return;
    isDragging = false;
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) next();
      else prev();
    }
  }
  
  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'Escape') uiStore.closeImagePreview();
  }
</script>

{#if $uiStore.showImagePreview}
  <div 
    class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
    on:touchstart={handleTouchStart}
    on:touchend={handleTouchEnd}
    on:keydown={handleKeydown}
    tabindex="0"
  >
    <button 
      class="absolute top-4 right-4 p-3 text-white/80 hover:text-white transition-colors z-10"
      on:click={() => uiStore.closeImagePreview()}
    >
      <X size={28} />
    </button>
    
    {#if $uiStore.previewIndex > 0}
      <button 
        class="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white transition-colors z-10"
        on:click={prev}
      >
        <ChevronLeft size={32} />
      </button>
    {/if}
    
    {#if $uiStore.previewIndex < $uiStore.previewImages.length - 1}
      <button 
        class="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white transition-colors z-10"
        on:click={next}
      >
        <ChevronRight size={32} />
      </button>
    {/if}
    
    <div class="max-w-[90vw] max-h-[90vh]">
      <img
        src={$uiStore.previewImages[$uiStore.previewIndex]}
        alt="Preview"
        class="max-w-full max-h-[85vh] object-contain animate-fade-in"
      />
    </div>
    
    {#if $uiStore.previewImages.length > 1}
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {#each $uiStore.previewImages as _, i}
          <button
            class="w-2 h-2 rounded-full transition-all {i === $uiStore.previewIndex ? 'bg-white w-6' : 'bg-white/40'}"
            on:click={() => uiStore.setPreviewIndex(i)}
          />
        {/each}
      </div>
    {/if}
  </div>
{/if}
