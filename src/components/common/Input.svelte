<script lang="ts">
  export let value = '';
  export let placeholder = '';
  export let type = 'text';
  export let disabled = false;
  export let error = '';
  export let icon: any = null;
  
  function handleInput(e: Event) {
    value = (e.target as HTMLInputElement).value;
  }
</script>

<div class="w-full">
  <div class="relative">
    {#if icon}
      <div class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        <svelte:component this={icon} size={20} />
      </div>
    {/if}
    <input
      {type}
      {value}
      {placeholder}
      {disabled}
      class="w-full px-4 py-3 bg-cream-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-primary-300 focus:bg-white transition-all duration-200 {icon ? 'pl-12' : ''} {error ? 'border-red-300 focus:border-red-400' : ''}"
      on:input={handleInput}
      on:change
      on:focus
      on:blur
    />
  </div>
  {#if error}
    <p class="mt-1 text-sm text-red-500">{error}</p>
  {/if}
</div>
