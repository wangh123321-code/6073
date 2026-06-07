<script lang="ts">
  import { toastStore } from '@/stores/ui';
  
  const typeStyles: Record<string, string> = {
    success: 'bg-mint-400 text-white',
    error: 'bg-red-400 text-white',
    info: 'bg-primary-400 text-white',
  };
  
  const typeIcons: Record<string, string> = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
  };
</script>

{#if $toastStore}
  <div class="fixed top-4 left-1/2 -translate-x-1/2 z-[100] animate-slide-up">
    <div class="flex items-center gap-2 px-5 py-3 rounded-2xl shadow-lg {typeStyles[$toastStore.type]}">
      <span class="w-5 h-5 flex items-center justify-center font-bold">
        {typeIcons[$toastStore.type]}
      </span>
      <span class="font-medium">{$toastStore.message}</span>
    </div>
  </div>
{/if}
