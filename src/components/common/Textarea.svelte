<script lang="ts">
  export let value = '';
  export let placeholder = '';
  export let rows = 4;
  export let maxLength: number | null = null;
  export let disabled = false;
  export let error = '';
  
  let textareaRef: HTMLTextAreaElement;
  
  function handleInput(e: Event) {
    value = (e.target as HTMLTextAreaElement).value;
  }
  
  function autoResize() {
    if (textareaRef) {
      textareaRef.style.height = 'auto';
      textareaRef.style.height = textareaRef.scrollHeight + 'px';
    }
  }
  
  $: if (value) autoResize();
</script>

<div class="w-full">
  <div class="relative">
    <textarea
      bind:this={textareaRef}
      {value}
      {placeholder}
      {rows}
      {disabled}
      maxlength={maxLength ?? undefined}
      class="w-full px-4 py-3 bg-cream-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-primary-300 focus:bg-white transition-all duration-200 resize-none {error ? 'border-red-300 focus:border-red-400' : ''}"
      on:input={handleInput}
      on:change
      on:focus
      on:blur
    />
    {#if maxLength}
      <div class="absolute right-3 bottom-3 text-xs text-gray-400">
        {value.length}/{maxLength}
      </div>
    {/if}
  </div>
  {#if error}
    <p class="mt-1 text-sm text-red-500">{error}</p>
  {/if}
</div>
