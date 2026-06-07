<script lang="ts">
  export let variant: 'filled' | 'outline' | 'soft' = 'soft';
  export let color: 'primary' | 'sakura' | 'mint' = 'primary';
  export let closable = false;
  
  const colorClasses: Record<string, Record<string, string>> = {
    primary: {
      filled: 'bg-primary-500 text-white',
      outline: 'border border-primary-400 text-primary-500',
      soft: 'bg-primary-100 text-primary-600',
    },
    sakura: {
      filled: 'bg-sakura-400 text-white',
      outline: 'border border-sakura-400 text-sakura-500',
      soft: 'bg-sakura-300/50 text-sakura-500',
    },
    mint: {
      filled: 'bg-mint-400 text-white',
      outline: 'border border-mint-400 text-mint-600',
      soft: 'bg-mint-300/50 text-mint-600',
    },
  };
</script>

<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium {colorClasses[color][variant]}">
  <slot />
  {#if closable}
    <button class="ml-1 hover:opacity-70 transition-opacity" on:click|stopPropagation>
      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  {/if}
</span>
