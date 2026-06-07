<script lang="ts">
  import { createEventDispatcher, onMount, onDestroy, tick } from 'svelte';
  import {
    X, RotateCw, FlipHorizontal, FlipVertical, Check, ChevronLeft, ChevronRight,
    Palette, Sticker, Sliders, RotateCcw, Eye, EyeOff, Trash2, ZoomIn, ZoomOut, Download
  } from 'lucide-svelte';
  import { FILTERS, loadImage, applyFilterToCanvas, renderStickers, exportEditedImage, type FilterOption } from '@/utils/image';
  import { CAT_STICKERS, stickerCategories, getStickerDataURL, preloadStickers, type CatSticker } from '@/utils/stickers';
  import type { StickerInstance, ImageEditMetadata } from '@/types';

  export let imageSrc: string;

  const dispatch = createEventDispatcher();

  let mainCanvas: HTMLCanvasElement;
  let filterCanvas: HTMLCanvasElement;
  let originalImg: HTMLImageElement | null = null;

  let mainCtx: CanvasRenderingContext2D | null = null;
  let filterCtx: CanvasRenderingContext2D | null = null;

  let selectedFilter: FilterOption = FILTERS[0];
  let selectedStickerCategory = 'all';
  let activeTab: 'filter' | 'sticker' | 'adjust' = 'filter';

  let rotation = 0;
  let flipX = false;
  let flipY = false;
  let exportQuality = 0.92;

  let stickers: StickerInstance[] = [];
  let selectedStickerId: string | null = null;
  let stickerZIndexCounter = 0;
  let stickerImageMap = new Map<string, HTMLImageElement | string>();

  let isExporting = false;
  let showCompare = false;
  let showQualitySlider = false;
  let isDragging = false;
  let isScaling = false;
  let isRotating = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let initialTransform = { x: 0, y: 0, scale: 0, rotation: 0 };

  let canvasWidth = 0;
  let canvasHeight = 0;
  let displayScale = 1;

  let lastRenderTime = 0;
  const MIN_RENDER_INTERVAL = 33;

  let filterThumbnails: Map<string, string> = new Map();
  let generatingThumbnails = false;

  onMount(async () => {
    await initEditor();
    await generateFilterThumbnails();
    window.addEventListener('resize', handleResize);
  });

  onDestroy(() => {
    window.removeEventListener('resize', handleResize);
  });

  async function initEditor() {
    originalImg = await loadImage(imageSrc);

    const maxDisplaySize = Math.min(window.innerWidth - 48, window.innerHeight - 300, 800);
    const imgAspect = originalImg.width / originalImg.height;

    if (originalImg.width > originalImg.height) {
      canvasWidth = Math.min(maxDisplaySize, originalImg.width);
      canvasHeight = canvasWidth / imgAspect;
    } else {
      canvasHeight = Math.min(maxDisplaySize, originalImg.height);
      canvasWidth = canvasHeight * imgAspect;
    }

    displayScale = Math.min(canvasWidth / originalImg.width, canvasHeight / originalImg.height);

    await tick();

    mainCtx = mainCanvas?.getContext('2d');
    filterCtx = filterCanvas?.getContext('2d', { willReadFrequently: true });

    try {
      const loadedMap = await preloadStickers();
      stickerImageMap = loadedMap;
    } catch (e) {
      console.warn('Failed to preload stickers, using fallback', e);
      CAT_STICKERS.forEach(s => stickerImageMap.set(s.id, getStickerDataURL(s)));
    }

    render();
  }

  async function generateFilterThumbnails() {
    generatingThumbnails = true;
    try {
      const thumbSize = 64;
      const thumbCanvas = document.createElement('canvas');
      const thumbCtx = thumbCanvas.getContext('2d');
      if (!thumbCtx || !originalImg) return;

      thumbCanvas.width = thumbSize;
      thumbCanvas.height = thumbSize;

      const scale = Math.min(thumbSize / originalImg.width, thumbSize / originalImg.height);
      const drawW = originalImg.width * scale;
      const drawH = originalImg.height * scale;
      const offsetX = (thumbSize - drawW) / 2;
      const offsetY = (thumbSize - drawH) / 2;

      for (const filter of FILTERS) {
        thumbCtx.clearRect(0, 0, thumbSize, thumbSize);
        thumbCtx.drawImage(originalImg, offsetX, offsetY, drawW, drawH);
        applyFilterToCanvas(thumbCtx, thumbSize, thumbSize, filter.id);
        filterThumbnails.set(filter.id, thumbCanvas.toDataURL('image/jpeg', 0.8));
      }
    } finally {
      generatingThumbnails = false;
    }
  }

  function handleResize() {
    if (!originalImg) return;
    const maxDisplaySize = Math.min(window.innerWidth - 48, window.innerHeight - 300, 800);
    const imgAspect = originalImg.width / originalImg.height;

    if (originalImg.width > originalImg.height) {
      canvasWidth = Math.min(maxDisplaySize, originalImg.width);
      canvasHeight = canvasWidth / imgAspect;
    } else {
      canvasHeight = Math.min(maxDisplaySize, originalImg.height);
      canvasWidth = canvasHeight * imgAspect;
    }
    displayScale = Math.min(canvasWidth / originalImg.width, canvasHeight / originalImg.height);
    render();
  }

  function render() {
    if (!mainCtx || !originalImg) return;

    const now = performance.now();
    if (now - lastRenderTime < MIN_RENDER_INTERVAL) return;
    lastRenderTime = now;

    const w = mainCanvas.width;
    const h = mainCanvas.height;

    mainCtx.clearRect(0, 0, w, h);

    if (showCompare) {
      mainCtx.drawImage(originalImg, 0, 0, w, h);
      return;
    }

    mainCtx.save();
    mainCtx.translate(w / 2, h / 2);
    mainCtx.rotate((rotation * Math.PI) / 180);
    mainCtx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

    const drawW = rotation === 90 || rotation === 270 ? h : w;
    const drawH = rotation === 90 || rotation === 270 ? w : h;

    mainCtx.drawImage(originalImg, -drawW / 2, -drawH / 2, drawW, drawH);
    mainCtx.restore();

    if (selectedFilter.id !== 'none') {
      applyFilterToCanvas(mainCtx, w, h, selectedFilter.id);
    }

    renderStickers(mainCtx!, {
      stickers,
      stickerMap: stickerImageMap,
      canvasWidth: w,
      canvasHeight: h,
      scale: 1,
    });

    if (selectedStickerId) {
      renderStickerSelection(selectedStickerId);
    }
  }

  function renderStickerSelection(stickerId: string) {
    const sticker = stickers.find(s => s.id === stickerId);
    if (!sticker || !mainCtx) return;

    const { x, y, scale: sScale, rotation: sRot } = sticker.transform;
    const baseSize = Math.min(canvasWidth, canvasHeight) * 0.2;
    const size = baseSize * sScale;

    const cx = x * canvasWidth;
    const cy = y * canvasHeight;

    mainCtx.save();
    mainCtx.translate(cx, cy);
    mainCtx.rotate((sRot * Math.PI) / 180);

    mainCtx.strokeStyle = '#3B82F6';
    mainCtx.lineWidth = 2;
    mainCtx.setLineDash([5, 5]);
    mainCtx.strokeRect(-size / 2, -size / 2, size, size);

    mainCtx.setLineDash([]);
    mainCtx.fillStyle = '#3B82F6';

    mainCtx.beginPath();
    mainCtx.arc(-size / 2, -size / 2, 8, 0, Math.PI * 2);
    mainCtx.fill();

    mainCtx.beginPath();
    mainCtx.arc(size / 2, -size / 2, 8, 0, Math.PI * 2);
    mainCtx.fill();

    mainCtx.beginPath();
    mainCtx.arc(size / 2, size / 2, 8, 0, Math.PI * 2);
    mainCtx.fill();

    mainCtx.fillStyle = '#EF4444';
    mainCtx.beginPath();
    mainCtx.arc(-size / 2, size / 2, 8, 0, Math.PI * 2);
    mainCtx.fill();
    mainCtx.fillStyle = 'white';
    mainCtx.font = 'bold 10px sans-serif';
    mainCtx.textAlign = 'center';
    mainCtx.textBaseline = 'middle';
    mainCtx.fillText('×', -size / 2, size / 2);

    mainCtx.restore();
  }

  function selectFilter(filter: FilterOption) {
    selectedFilter = filter;
    requestAnimationFrame(render);
  }

  function rotateImage() {
    rotation = (rotation + 90) % 360;
    requestAnimationFrame(render);
  }

  function flipHorizontal() {
    flipX = !flipX;
    requestAnimationFrame(render);
  }

  function flipVertical() {
    flipY = !flipY;
    requestAnimationFrame(render);
  }

  function addSticker(sticker: CatSticker) {
    const newSticker: StickerInstance = {
      id: `sticker_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      stickerId: sticker.id,
      transform: {
        x: 0.5,
        y: 0.5,
        scale: 1,
        rotation: 0,
      },
      zIndex: stickerZIndexCounter++,
    };
    stickers = [...stickers, newSticker];
    selectedStickerId = newSticker.id;
    requestAnimationFrame(render);
  }

  function deleteSticker(stickerId: string) {
    stickers = stickers.filter(s => s.id !== stickerId);
    if (selectedStickerId === stickerId) {
      selectedStickerId = null;
    }
    requestAnimationFrame(render);
  }

  function getCanvasCoords(e: MouseEvent | TouchEvent): { x: number; y: number } {
    const rect = mainCanvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) / rect.width,
      y: (clientY - rect.top) / rect.height,
    };
  }

  function hitTestSticker(x: number, y: number): StickerInstance | null {
    const sortedStickers = [...stickers].sort((a, b) => b.zIndex - a.zIndex);
    for (const sticker of sortedStickers) {
      const { x: sx, y: sy, scale, rotation } = sticker.transform;
      const baseSize = Math.min(canvasWidth, canvasHeight) * 0.2;
      const size = baseSize * scale / Math.min(canvasWidth, canvasHeight);

      const dx = x - sx;
      const dy = y - sy;
      const angle = (-rotation * Math.PI) / 180;
      const rotatedX = dx * Math.cos(angle) - dy * Math.sin(angle);
      const rotatedY = dx * Math.sin(angle) + dy * Math.cos(angle);

      if (Math.abs(rotatedX) <= size / 2 && Math.abs(rotatedY) <= size / 2) {
        return sticker;
      }
    }
    return null;
  }

  function hitTestHandle(x: number, y: number, sticker: StickerInstance): 'move' | 'scale' | 'rotate' | 'delete' | null {
    const { x: sx, y: sy, scale, rotation } = sticker.transform;
    const baseSize = Math.min(canvasWidth, canvasHeight) * 0.2;
    const size = baseSize * scale / Math.min(canvasWidth, canvasHeight);
    const handleSize = 8 / Math.min(canvasWidth, canvasHeight);

    const dx = x - sx;
    const dy = y - sy;
    const angle = (-rotation * Math.PI) / 180;
    const rotatedX = dx * Math.cos(angle) - dy * Math.sin(angle);
    const rotatedY = dx * Math.sin(angle) + dy * Math.cos(angle);

    if (Math.abs(rotatedX + size / 2) < handleSize && Math.abs(rotatedY + size / 2) < handleSize) {
      return 'rotate';
    }
    if (Math.abs(rotatedX - size / 2) < handleSize && Math.abs(rotatedY + size / 2) < handleSize) {
      return 'rotate';
    }
    if (Math.abs(rotatedX - size / 2) < handleSize && Math.abs(rotatedY - size / 2) < handleSize) {
      return 'scale';
    }
    if (Math.abs(rotatedX + size / 2) < handleSize && Math.abs(rotatedY - size / 2) < handleSize) {
      return 'delete';
    }

    if (Math.abs(rotatedX) <= size / 2 && Math.abs(rotatedY) <= size / 2) {
      return 'move';
    }

    return null;
  }

  function handleCanvasMouseDown(e: MouseEvent) {
    const coords = getCanvasCoords(e);
    const hitSticker = hitTestSticker(coords.x, coords.y);

    if (hitSticker) {
      selectedStickerId = hitSticker.id;
      const handleType = hitTestHandle(coords.x, coords.y, hitSticker);

      if (handleType === 'delete') {
        deleteSticker(hitSticker.id);
        return;
      }

      if (handleType === 'move') {
        isDragging = true;
        dragStartX = coords.x;
        dragStartY = coords.y;
        initialTransform = { ...hitSticker.transform };
      } else if (handleType === 'scale') {
        isScaling = true;
        dragStartX = coords.x;
        dragStartY = coords.y;
        initialTransform = { ...hitSticker.transform };
      } else if (handleType === 'rotate') {
        isRotating = true;
        dragStartX = coords.x;
        dragStartY = coords.y;
        initialTransform = { ...hitSticker.transform };
      }

      requestAnimationFrame(render);
    } else {
      selectedStickerId = null;
      requestAnimationFrame(render);
    }
  }

  function handleCanvasMouseMove(e: MouseEvent) {
    if (!selectedStickerId || (!isDragging && !isScaling && !isRotating)) return;

    const coords = getCanvasCoords(e);
    const stickerIndex = stickers.findIndex(s => s.id === selectedStickerId);
    if (stickerIndex === -1) return;

    const sticker = stickers[stickerIndex];
    const dx = coords.x - dragStartX;
    const dy = coords.y - dragStartY;

    if (isDragging) {
      const newStickers = [...stickers];
      newStickers[stickerIndex] = {
        ...sticker,
        transform: {
          ...sticker.transform,
          x: Math.max(0, Math.min(1, initialTransform.x + dx)),
          y: Math.max(0, Math.min(1, initialTransform.y + dy)),
        },
      };
      stickers = newStickers;
    } else if (isScaling) {
      const distance = Math.sqrt(dx * dx + dy * dy) * Math.min(canvasWidth, canvasHeight);
      const baseSize = Math.min(canvasWidth, canvasHeight) * 0.2;
      const scaleFactor = 1 + (distance * 2) / baseSize;
      const newStickers = [...stickers];
      newStickers[stickerIndex] = {
        ...sticker,
        transform: {
          ...sticker.transform,
          scale: Math.max(0.3, Math.min(3, initialTransform.scale * scaleFactor)),
        },
      };
      stickers = newStickers;
    } else if (isRotating) {
      const startAngle = Math.atan2(dragStartY - sticker.transform.y, dragStartX - sticker.transform.x);
      const currentAngle = Math.atan2(coords.y - sticker.transform.y, coords.x - sticker.transform.x);
      const angleDiff = (currentAngle - startAngle) * (180 / Math.PI);
      const newStickers = [...stickers];
      newStickers[stickerIndex] = {
        ...sticker,
        transform: {
          ...sticker.transform,
          rotation: initialTransform.rotation + angleDiff,
        },
      };
      stickers = newStickers;
    }

    requestAnimationFrame(render);
  }

  function handleCanvasMouseUp() {
    isDragging = false;
    isScaling = false;
    isRotating = false;
  }

  function handleCanvasWheel(e: WheelEvent) {
    if (!selectedStickerId) return;
    e.preventDefault();

    const stickerIndex = stickers.findIndex(s => s.id === selectedStickerId);
    if (stickerIndex === -1) return;

    const sticker = stickers[stickerIndex];
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newStickers = [...stickers];
    newStickers[stickerIndex] = {
      ...sticker,
      transform: {
        ...sticker.transform,
        scale: Math.max(0.3, Math.min(3, sticker.transform.scale + delta)),
      },
    };
    stickers = newStickers;
    requestAnimationFrame(render);
  }

  function toggleCompare() {
    showCompare = !showCompare;
    requestAnimationFrame(render);
  }

  function resetAll() {
    selectedFilter = FILTERS[0];
    rotation = 0;
    flipX = false;
    flipY = false;
    stickers = [];
    selectedStickerId = null;
    showCompare = false;
    requestAnimationFrame(render);
  }

  async function confirm() {
    if (!originalImg) return;

    isExporting = true;
    try {
      const exportStartTime = performance.now();

      const editedImage = await exportEditedImage({
        imageSrc,
        filterId: selectedFilter.id,
        rotation,
        flipX,
        flipY,
        stickers,
        stickerMap: stickerImageMap,
        quality: exportQuality,
      });

      const metadata: ImageEditMetadata = {
        filterId: selectedFilter.id,
        rotation,
        flipX,
        flipY,
        stickers,
        exportQuality,
      };

      const exportEndTime = performance.now();
      console.log(`Total export time: ${(exportEndTime - exportStartTime).toFixed(2)}ms`);

      dispatch('confirm', {
        image: editedImage,
        metadata,
      });
    } finally {
      isExporting = false;
    }
  }

  function cancel() {
    dispatch('cancel');
  }

  function getFilteredStickers(): CatSticker[] {
    if (selectedStickerCategory === 'all') return CAT_STICKERS;
    return CAT_STICKERS.filter(s => s.category === selectedStickerCategory);
  }

  function bringForward() {
    if (!selectedStickerId) return;
    const idx = stickers.findIndex(s => s.id === selectedStickerId);
    if (idx >= 0) {
      const newStickers = [...stickers];
      newStickers[idx] = { ...newStickers[idx], zIndex: stickerZIndexCounter++ };
      stickers = newStickers;
      requestAnimationFrame(render);
    }
  }

  function sendBackward() {
    if (!selectedStickerId) return;
    const idx = stickers.findIndex(s => s.id === selectedStickerId);
    if (idx >= 0) {
      const newStickers = [...stickers];
      newStickers[idx] = { ...newStickers[idx], zIndex: -stickerZIndexCounter++ };
      stickers = newStickers;
      requestAnimationFrame(render);
    }
  }
</script>

<div class="fixed inset-0 z-50 bg-black/95 flex flex-col select-none">
  <div class="flex items-center justify-between px-4 py-3 border-b border-white/10">
    <button class="p-2 text-white/80 hover:text-white transition-colors rounded-xl hover:bg-white/10" on:click={cancel}>
      <X size={24} />
    </button>
    <h3 class="text-white font-medium text-lg">编辑图片</h3>
    <button
      class="flex items-center gap-2 px-5 py-2 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30"
      on:click={confirm}
      disabled={isExporting}
    >
      {#if isExporting}
        <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        <span>处理中...</span>
      {:else}
        <Check size={18} />
        <span>完成</span>
      {/if}
    </button>
  </div>

  <div class="flex-1 flex items-center justify-center p-4 overflow-hidden">
    <div class="relative">
      <canvas
        bind:this={mainCanvas}
        width={canvasWidth}
        height={canvasHeight}
        class="rounded-2xl shadow-2xl cursor-crosshair touch-none"
        style="max-width: 100%; max-height: calc(100vh - 320px);"
        on:mousedown={handleCanvasMouseDown}
        on:mousemove={handleCanvasMouseMove}
        on:mouseup={handleCanvasMouseUp}
        on:mouseleave={handleCanvasMouseUp}
        on:wheel={handleCanvasWheel}
      />
      <canvas
        bind:this={filterCanvas}
        width={64}
        height={64}
        class="hidden"
      />

      {#if showCompare}
        <div class="absolute top-3 left-3 px-3 py-1 bg-black/60 text-white text-sm rounded-full backdrop-blur-sm">
          原图
        </div>
      {/if}

      {#if selectedStickerId}
        <div class="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-black/70 rounded-2xl backdrop-blur-md">
          <button
            class="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all"
            on:click={sendBackward}
            title="下移一层"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            class="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-xl transition-all"
            on:click={bringForward}
            title="上移一层"
          >
            <ChevronRight size={18} />
          </button>
          <div class="w-px h-6 bg-white/20" />
          <button
            class="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-xl transition-all"
            on:click={() => deleteSticker(selectedStickerId)}
            title="删除贴纸"
          >
            <Trash2 size={18} />
          </button>
        </div>
      {/if}
    </div>
  </div>

  <div class="bg-gray-900/80 backdrop-blur-xl border-t border-white/10">
    <div class="flex items-center justify-center gap-2 py-3 border-b border-white/10 px-4">
      <button
        class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all {activeTab === 'filter' ? 'bg-primary-500 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}"
        on:click={() => activeTab = 'filter'}
      >
        <Palette size={18} />
        <span class="text-sm font-medium">滤镜</span>
      </button>
      <button
        class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all {activeTab === 'sticker' ? 'bg-primary-500 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}"
        on:click={() => activeTab = 'sticker'}
      >
        <Sticker size={18} />
        <span class="text-sm font-medium">贴纸</span>
      </button>
      <button
        class="flex items-center gap-2 px-4 py-2 rounded-xl transition-all {activeTab === 'adjust' ? 'bg-primary-500 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}"
        on:click={() => activeTab = 'adjust'}
      >
        <Sliders size={18} />
        <span class="text-sm font-medium">调整</span>
      </button>

      <div class="flex-1" />

      <button
        class="p-2 rounded-xl transition-all {showCompare ? 'bg-primary-500 text-white' : 'text-white/70 hover:text-white hover:bg-white/10'}"
        on:click={toggleCompare}
        title="对比原图"
      >
        {#if showCompare}
          <EyeOff size={20} />
        {:else}
          <Eye size={20} />
        {/if}
      </button>
      <button
        class="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all"
        on:click={resetAll}
        title="一键重置"
      >
        <RotateCcw size={20} />
      </button>
    </div>

    {#if activeTab === 'filter'}
      <div class="py-4 px-4 overflow-x-auto">
        <div class="flex gap-3 min-w-max justify-center">
          {#each FILTERS as filter}
            <button
              class="flex flex-col items-center gap-2 transition-all group {selectedFilter.id === filter.id ? 'scale-105' : 'opacity-70 hover:opacity-100'}"
              on:click={() => selectFilter(filter)}
              title={filter.description}
            >
              <div class="relative w-16 h-16 rounded-xl overflow-hidden border-2 {selectedFilter.id === filter.id ? 'border-primary-400 ring-2 ring-primary-400/30' : 'border-transparent'} transition-all">
                {#if filterThumbnails.has(filter.id)}
                  <img
                    src={filterThumbnails.get(filter.id)}
                    alt={filter.name}
                    class="w-full h-full object-cover"
                  />
                {:else}
                  <div class="w-full h-full bg-gray-700 animate-pulse" />
                {/if}
                {#if selectedFilter.id === filter.id}
                  <div class="absolute inset-0 bg-primary-500/20 flex items-center justify-center">
                    <Check size={16} class="text-white" />
                  </div>
                {/if}
              </div>
              <span class="text-xs text-white/80 whitespace-nowrap font-medium">{filter.name}</span>
            </button>
          {/each}
        </div>
      </div>
    {/if}

    {#if activeTab === 'sticker'}
      <div class="py-3 px-4">
        <div class="flex gap-2 mb-3 overflow-x-auto pb-1">
          <button
            class="px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all {selectedStickerCategory === 'all' ? 'bg-primary-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}"
            on:click={() => selectedStickerCategory = 'all'}
          >
            全部
          </button>
          {#each stickerCategories as cat}
            <button
              class="px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all {selectedStickerCategory === cat.id ? 'bg-primary-500 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}"
              on:click={() => selectedStickerCategory = cat.id}
            >
              {cat.icon} {cat.name}
            </button>
          {/each}
        </div>
        <div class="grid grid-cols-6 gap-2 max-h-40 overflow-y-auto">
          {#each getFilteredStickers() as sticker}
            <button
              class="aspect-square flex items-center justify-center p-2 bg-white/5 rounded-xl hover:bg-white/15 hover:scale-105 transition-all active:scale-95"
              on:click={() => addSticker(sticker)}
              title={sticker.name}
            >
              <img
                src={getStickerDataURL(sticker)}
                alt={sticker.name}
                class="w-full h-full object-contain"
                draggable={false}
              />
            </button>
          {/each}
        </div>
        <p class="text-xs text-white/50 text-center mt-3">
          点击添加贴纸，拖拽移动，右下角缩放，右上角旋转
        </p>
      </div>
    {/if}

    {#if activeTab === 'adjust'}
      <div class="py-4 px-6 space-y-4">
        <div class="grid grid-cols-4 gap-3">
          <button
            class="flex flex-col items-center gap-1.5 p-3 bg-white/5 rounded-xl hover:bg-white/15 transition-all"
            on:click={rotateImage}
          >
            <RotateCw size={22} class="text-white/80" />
            <span class="text-xs text-white/70">旋转90°</span>
          </button>
          <button
            class="flex flex-col items-center gap-1.5 p-3 bg-white/5 rounded-xl hover:bg-white/15 transition-all"
            on:click={flipHorizontal}
          >
            <FlipHorizontal size={22} class="text-white/80" />
            <span class="text-xs text-white/70">水平翻转</span>
          </button>
          <button
            class="flex flex-col items-center gap-1.5 p-3 bg-white/5 rounded-xl hover:bg-white/15 transition-all"
            on:click={flipVertical}
          >
            <FlipVertical size={22} class="text-white/80" />
            <span class="text-xs text-white/70">垂直翻转</span>
          </button>
          <button
            class="flex flex-col items-center gap-1.5 p-3 bg-white/5 rounded-xl hover:bg-white/15 transition-all relative"
            on:click={() => showQualitySlider = !showQualitySlider}
          >
            <Download size={22} class="text-white/80" />
            <span class="text-xs text-white/70">质量 {Math.round(exportQuality * 100)}%</span>
          </button>
        </div>

        {#if showQualitySlider}
          <div class="bg-white/5 rounded-xl p-4 space-y-2">
            <div class="flex justify-between text-sm text-white/70">
              <span>导出质量</span>
              <span class="font-mono">{Math.round(exportQuality * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1"
              step="0.05"
              bind:value={exportQuality}
              class="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-primary-500"
            />
            <div class="flex justify-between text-xs text-white/50">
              <span>小文件</span>
              <span>高质量</span>
            </div>
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>
