<script lang="ts">
  export let src: string;
  export let alt = '';
  export let size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';
  export let verified = false;
  
  const sizeClasses: Record<string, string> = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  };
  
  const verifiedSizeClasses: Record<string, string> = {
    xs: 'w-3 h-3 -bottom-0.5 -right-0.5',
    sm: 'w-3.5 h-3.5 -bottom-0.5 -right-0.5',
    md: 'w-4 h-4 -bottom-0.5 -right-0.5',
    lg: 'w-5 h-5 -bottom-1 -right-1',
    xl: 'w-6 h-6 -bottom-1 -right-1',
  };
</script>

<div class="relative inline-block">
  <img
    {src}
    {alt}
    class="avatar object-cover {sizeClasses[size]}"
    loading="lazy"
  />
  {#if verified}
    <div class="absolute bg-primary-400 rounded-full flex items-center justify-center {verifiedSizeClasses[size]}">
      <svg class="w-2/3 h-2/3 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    </div>
  {/if}
</div>
