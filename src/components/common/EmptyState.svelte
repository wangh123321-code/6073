<script lang="ts">
  export let emoji = '🐱';
  export let title = '暂无数据';
  export let description = '';
</script>

<div class="flex flex-col items-center justify-center py-16 px-4 text-center">
  <div class="text-6xl mb-4 animate-float">{emoji}</div>
  <h3 class="text-xl font-bold text-gray-700 mb-2">{title}</h3>
  {#if description}
    <p class="text-gray-500 max-w-sm">{description}</p>
  {/if}
  <div class="mt-6">
    <slot />
  </div>
</div>
