<script lang="ts">
  import Navbar from './Navbar.svelte';
  import Sidebar from './Sidebar.svelte';
  import Toast from '@/components/common/Toast.svelte';
  import ImagePreview from '@/components/common/ImagePreview.svelte';
</script>

<div class="min-h-screen bg-cream-100">
  <Navbar />
  
  <div class="max-w-6xl mx-auto px-4 py-6 flex gap-8">
    <main class="flex-1 min-w-0">
      <slot />
    </main>
    
    <Sidebar />
  </div>
  
  <Toast />
  <ImagePreview />
</div>
