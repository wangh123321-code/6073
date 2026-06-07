<script lang="ts">
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';
  
  export let show = false;
  export let title = '';
  export let closeOnBackdrop = true;
  export let showClose = true;
  
  const dispatch = createEventDispatcher();
  
  function handleBackdropClick() {
    if (closeOnBackdrop) {
      dispatch('close');
    }
  }
  
  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && show) {
      dispatch('close');
    }
  }
  
  onMount(() => {
    document.addEventListener('keydown', handleKeydown);
  });
  
  onDestroy(() => {
    document.removeEventListener('keydown', handleKeydown);
  });
</script>

{#if show}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" on:click={handleBackdropClick}>
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" />
    
    <div class="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden animate-pop-in" on:click|stopPropagation>
      {#if title || showClose}
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          {#if title}
            <h3 class="text-lg font-bold text-gray-800">{title}</h3>
          {:else}
            <div />
          {/if}
          {#if showClose}
            <button
              class="p-2 hover:bg-gray-100 rounded-full transition-colors"
              on:click={() => dispatch('close')}
            >
              <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          {/if}
        </div>
      {/if}
      
      <div class="overflow-y-auto max-h-[calc(90vh-80px)]">
        <slot />
      </div>
    </div>
  </div>
{/if}
