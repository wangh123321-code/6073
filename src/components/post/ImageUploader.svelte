<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import { Plus, X, Image as ImageIcon, Sparkles } from 'lucide-svelte';
  import { fileToDataURL } from '@/utils/image';
  import { showToast } from '@/stores/ui';
  import type { ImageEditMetadata } from '@/types';
  
  export let images: string[] = [];
  export let imageEditMetadata: ImageEditMetadata[] = [];
  export let maxImages = 9;
  
  const dispatch = createEventDispatcher();
  
  let fileInput: HTMLInputElement;
  let dragging = false;
  
  function triggerFileInput() {
    fileInput.click();
  }
  
  async function handleFiles(files: FileList | null) {
    if (!files) return;
    
    const remainingSlots = maxImages - images.length;
    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    
    for (const file of filesToProcess) {
      if (!file.type.startsWith('image/')) {
        showToast('请选择图片文件', 'error');
        continue;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        showToast('图片大小不能超过10MB', 'error');
        continue;
      }
      
      try {
        const dataUrl = await fileToDataURL(file);
        images = [...images, dataUrl];
        dispatch('change', images);
      } catch (error) {
        showToast('图片加载失败', 'error');
      }
    }
  }
  
  function removeImage(index: number) {
    images = images.filter((_, i) => i !== index);
    imageEditMetadata = imageEditMetadata.filter((_, i) => i !== index);
    dispatch('change', images);
  }

  function hasEditMetadata(index: number): boolean {
    return !!imageEditMetadata[index] && imageEditMetadata[index].filterId !== 'none';
  }
  
  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    dragging = true;
  }
  
  function handleDragLeave() {
    dragging = false;
  }
  
  function handleDrop(e: DragEvent) {
    e.preventDefault();
    dragging = false;
    handleFiles(e.dataTransfer?.files || null);
  }
  
  function editImage(index: number) {
    dispatch('edit', index);
  }
</script>

<div class="space-y-3">
  <div 
    class="grid grid-cols-3 gap-3"
    on:dragover={handleDragOver}
    on:dragleave={handleDragLeave}
    on:drop={handleDrop}
  >
    {#each images as img, i}
      <div class="relative aspect-square rounded-2xl overflow-hidden group">
        <img src={img} alt="" class="w-full h-full object-cover" />
        {#if hasEditMetadata(i)}
          <div class="absolute top-2 right-2 px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full flex items-center gap-1">
            <Sparkles size={10} />
            <span>已编辑</span>
          </div>
        {/if}
        <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button 
            class="p-2 bg-white/90 rounded-full text-gray-700 hover:bg-white transition-colors"
            on:click={() => editImage(i)}
          >
            <ImageIcon size={18} />
          </button>
          <button 
            class="p-2 bg-red-500/90 rounded-full text-white hover:bg-red-500 transition-colors"
            on:click={() => removeImage(i)}
          >
            <X size={18} />
          </button>
        </div>
        <div class="absolute top-2 left-2 px-2 py-0.5 bg-black/50 text-white text-xs rounded-full">
          {i + 1}/{images.length}
        </div>
      </div>
    {/each}
    
    {#if images.length < maxImages}
      <button
        class="aspect-square flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary-300 text-primary-400 hover:border-primary-400 hover:bg-primary-50 transition-all duration-200 {dragging ? 'bg-primary-100 border-primary-500' : ''}"
        on:click={triggerFileInput}
      >
        <Plus size={32} />
        <span class="text-sm font-medium">添加图片</span>
        <span class="text-xs text-gray-400">{images.length}/{maxImages}</span>
      </button>
    {/if}
  </div>
  
  <input
    bind:this={fileInput}
    type="file"
    accept="image/*"
    multiple
    class="hidden"
    on:change={(e) => handleFiles(e.target.files)}
  />
  
  <p class="text-xs text-gray-400">
    支持拖拽上传，最多上传 {maxImages} 张图片，单张不超过10MB
  </p>
</div>
