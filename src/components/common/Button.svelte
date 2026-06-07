<script lang="ts">
  type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';
  type Size = 'sm' | 'md' | 'lg';
  
  export let variant: Variant = 'primary';
  export let size: Size = 'md';
  export let disabled = false;
  export let loading = false;
  export let fullWidth = false;
  
  const variantClasses: Record<Variant, string> = {
    primary: 'bg-gradient-to-r from-primary-400 to-primary-500 text-white hover:shadow-lg hover:-translate-y-0.5',
    secondary: 'bg-white text-primary-500 border-2 border-primary-300 hover:bg-primary-50 hover:border-primary-400',
    outline: 'bg-transparent text-primary-500 border border-primary-400 hover:bg-primary-50',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100',
  };
  
  const sizeClasses: Record<Size, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  };
</script>

<button
  class="inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none {variantClasses[variant]} {sizeClasses[size]} {fullWidth ? 'w-full' : ''}"
  disabled={disabled || loading}
  on:click
  on:mouseenter
  on:mouseleave
>
  {#if loading}
    <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </svg>
  {/if}
  <slot />
</button>
