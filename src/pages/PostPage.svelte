<script lang="ts">
  import { navigate } from 'svelte-routing';
  import { ArrowLeft, Hash, MapPin, Eye, EyeOff } from 'lucide-svelte';
  import Button from '@/components/common/Button.svelte';
  import Textarea from '@/components/common/Textarea.svelte';
  import ImageUploader from '@/components/post/ImageUploader.svelte';
  import ImageEditor from '@/components/post/ImageEditor.svelte';
  import CatTagSelector from '@/components/post/CatTagSelector.svelte';
  import Tag from '@/components/common/Tag.svelte';
  import { createPost } from '@/services/post';
  import { ui } from '@/stores/ui';
  import { feedStore } from '@/stores/feed';
  import type { CatTag, ImageEditMetadata, CreatePostRequest } from '@/types';

  let content = '';
  let images: string[] = [];
  let imageEditMetadata: ImageEditMetadata[] = [];
  let catTags: CatTag[] = [];
  let topicTags: string[] = [];
  let topicInput = '';
  let editingImageIndex = -1;
  let isPublic = true;
  let isSubmitting = false;

  const popularTopics = ['猫咪日常', '萌宠日记', '猫咪表情包', '养猫经验', '猫咪健康'];

  function handleEditImage(index: number) {
    editingImageIndex = index;
  }

  function handleImageEditConfirm(e: CustomEvent<{ image: string; metadata: ImageEditMetadata }>) {
    if (editingImageIndex >= 0) {
      const { image, metadata } = e.detail;
      images = images.map((img, i) => i === editingImageIndex ? image : img);
      imageEditMetadata = imageEditMetadata.map((m, i) => i === editingImageIndex ? metadata : m);
      if (imageEditMetadata.length <= editingImageIndex) {
        const newMetadata = [...imageEditMetadata];
        newMetadata[editingImageIndex] = metadata;
        imageEditMetadata = newMetadata;
      }
    }
    editingImageIndex = -1;
  }

  function handleImageEditCancel() {
    editingImageIndex = -1;
  }

  function addTopic(tag: string) {
    const cleanTag = tag.replace(/^#/, '').trim();
    if (cleanTag && !topicTags.includes(cleanTag) && topicTags.length < 5) {
      topicTags = [...topicTags, cleanTag];
    }
    topicInput = '';
  }

  function removeTopic(index: number) {
    topicTags = topicTags.filter((_, i) => i !== index);
  }

  function handleTopicKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      addTopic(topicInput);
    }
  }

  async function handleSubmit() {
    if (!content.trim() && images.length === 0) {
      ui.showToast('说点什么或上传图片吧~', 'warning');
      return;
    }

    isSubmitting = true;
    try {
      const postData: CreatePostRequest = {
        content: content.trim(),
        images,
        catTags,
        topics: topicTags,
        visibility: isPublic ? 'public' : 'friends',
      };

      if (imageEditMetadata.length > 0) {
        const normalizedMetadata: ImageEditMetadata[] = [];
        for (let i = 0; i < images.length; i++) {
          normalizedMetadata.push(imageEditMetadata[i] || {
            filterId: 'none',
            rotation: 0,
            flipX: false,
            flipY: false,
            stickers: [],
            exportQuality: 0.92,
          });
        }
        postData.imageEditMetadata = normalizedMetadata;
      }

      const newPost = await createPost(postData);
      feedStore.addPost(newPost);
      ui.showToast('发布成功！', 'success');
      navigate('/');
    } catch (error) {
      ui.showToast('发布失败，请重试', 'error');
    } finally {
      isSubmitting = false;
    }
  }

  function goBack() {
    window.history.back();
  }
</script>

<div class="space-y-6">
  <div class="flex items-center gap-4">
    <button 
      class="p-2 hover:bg-white rounded-full transition-colors"
      on:click={goBack}
    >
      <ArrowLeft size={20} class="text-gray-600" />
    </button>
    <h1 class="text-xl font-bold text-gray-800">发布动态</h1>
    <div class="flex-1" />
    <Button 
      variant="primary" 
      on:click={handleSubmit}
      disabled={isSubmitting}
    >
      {#if isSubmitting}
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>发布中...</span>
        </div>
      {:else}
        发布
      {/if}
    </Button>
  </div>

  <div class="card p-6 space-y-6">
    <Textarea
      bind:value={content}
      placeholder="分享你家主子的日常吧~ #话题标签"
      rows={4}
      maxLength={500}
      showCount
    />

    <ImageUploader 
      bind:images 
      bind:imageEditMetadata
      on:edit={(e) => handleEditImage(e.detail)}
    />

    <div class="space-y-3">
      <div class="flex items-center gap-2 text-sm text-gray-600">
        <Hash size={16} />
        <span>猫咪标签</span>
      </div>
      <CatTagSelector bind:selectedTags={catTags} />
    </div>

    <div class="space-y-3">
      <div class="flex items-center gap-2 text-sm text-gray-600">
        <Hash size={16} />
        <span>话题标签（最多5个）</span>
      </div>
      
      <div class="flex flex-wrap gap-2">
        {#each topicTags as tag, i}
          <Tag variant="filled" on:click={() => removeTopic(i)} closable>
            #{tag}
          </Tag>
        {/each}
      </div>

      <div class="flex gap-2">
        <input
          bind:value={topicInput}
          on:keydown={handleTopicKeydown}
          placeholder="输入话题后按回车添加"
          class="input-base flex-1"
          maxlength={20}
        />
        <Button variant="outline" on:click={() => addTopic(topicInput)}>
          添加
        </Button>
      </div>

      <div class="flex flex-wrap gap-2">
        {#each popularTopics as topic}
          {#if !topicTags.includes(topic)}
            <button
              class="text-sm text-primary-500 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded-full transition-colors"
              on:click={() => addTopic(topic)}
            >
              + #{topic}
            </button>
          {/if}
        {/each}
      </div>
    </div>

    <div class="flex items-center justify-between pt-4 border-t border-gray-100">
      <div class="flex items-center gap-4">
        <button class="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors">
          <MapPin size={18} />
          <span class="text-sm">添加位置</span>
        </button>
      </div>
      
      <button 
        class="flex items-center gap-2 px-4 py-2 rounded-xl transition-colors"
        class:bg-primary-50={!isPublic}
        class:text-primary-500={!isPublic}
        class:text-gray-500={isPublic}
        on:click={() => isPublic = !isPublic}
      >
        {#if isPublic}
          <Eye size={18} />
          <span class="text-sm">公开</span>
        {:else}
          <EyeOff size={18} />
          <span class="text-sm">仅好友可见</span>
        {/if}
      </button>
    </div>
  </div>
</div>

{#if editingImageIndex >= 0 && images[editingImageIndex]}
  <ImageEditor
    imageSrc={images[editingImageIndex]}
    on:confirm={(e) => handleImageEditConfirm(e.detail)}
    on:cancel={handleImageEditCancel}
  />
{/if}
