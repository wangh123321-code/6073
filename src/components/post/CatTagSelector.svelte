<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import { Plus, X, ChevronDown } from 'lucide-svelte';
  import type { CatTag, CatProfile } from '@/types';
  import { formatAge } from '@/utils/format';
  import { currentUser } from '@/stores/user';
  
  export let selectedTags: CatTag[] = [];
  
  const dispatch = createEventDispatcher();
  
  let showSelector = false;
  let customName = '';
  let customBreed = '';
  let customAge = '';
  
  const catBreeds = [
    '橘猫', '英国短毛猫', '布偶猫', '暹罗猫', '缅因猫', 
    '苏格兰折耳', '三花猫', '狸花猫', '奶牛猫', '蓝白',
    '金渐层', '银渐层', '斯芬克斯', '加菲猫', '波斯猫', '田园猫'
  ];
  
  function addFromProfile(cat: CatProfile) {
    const newTag: CatTag = {
      id: `tag_${Date.now()}`,
      name: cat.name,
      breed: cat.breed,
      age: cat.age,
      avatar: cat.avatar,
    };
    
    if (!selectedTags.find(t => t.name === cat.name)) {
      selectedTags = [...selectedTags, newTag];
      dispatch('change', selectedTags);
    }
    showSelector = false;
  }
  
  function addCustom() {
    if (!customName.trim() || !customBreed || !customAge) return;
    
    const newTag: CatTag = {
      id: `tag_${Date.now()}`,
      name: customName.trim(),
      breed: customBreed,
      age: parseInt(customAge),
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cat%20avatar&image_size=square',
    };
    
    selectedTags = [...selectedTags, newTag];
    dispatch('change', selectedTags);
    
    customName = '';
    customBreed = '';
    customAge = '';
    showSelector = false;
  }
  
  function removeTag(index: number) {
    selectedTags = selectedTags.filter((_, i) => i !== index);
    dispatch('change', selectedTags);
  }
</script>

<div class="space-y-3">
  <div class="flex flex-wrap gap-2">
    {#each selectedTags as tag, i}
      <div class="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-sakura-300/50 to-primary-100 rounded-full">
        <img src={tag.avatar} alt="" class="w-6 h-6 rounded-full object-cover" />
        <span class="font-medium text-gray-700">{tag.name}</span>
        <span class="text-xs text-gray-500">· {tag.breed}</span>
        <button 
          class="ml-1 p-0.5 hover:bg-white/50 rounded-full transition-colors"
          on:click={() => removeTag(i)}
        >
          <X size={14} class="text-gray-500" />
        </button>
      </div>
    {/each}
    
    {#if selectedTags.length < 3}
      <div class="relative">
        <button
          class="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-primary-300 text-primary-500 rounded-full hover:bg-primary-50 transition-colors"
          on:click={() => showSelector = !showSelector}
        >
          <Plus size={18} />
          <span class="text-sm font-medium">添加猫咪标签</span>
          <ChevronDown size={16} class="transition-transform {showSelector ? 'rotate-180' : ''}" />
        </button>
        
        {#if showSelector}
          <div class="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-20">
            {#if $currentUser && $currentUser.cats.length > 0}
              <div class="p-3 border-b border-gray-100">
                <p class="text-sm font-medium text-gray-700 mb-2">从我的猫咪选择</p>
                <div class="space-y-2">
                  {#each $currentUser.cats as cat}
                    <button
                      class="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-cream-50 transition-colors text-left"
                      on:click={() => addFromProfile(cat)}
                      disabled={selectedTags.some(t => t.name === cat.name)}
                      class:opacity-50={selectedTags.some(t => t.name === cat.name)}
                    >
                      <img src={cat.avatar} alt="" class="w-10 h-10 rounded-full object-cover" />
                      <div class="flex-1">
                        <div class="font-medium text-gray-800">{cat.name}</div>
                        <div class="text-xs text-gray-500">{cat.breed} · {formatAge(cat.age)}</div>
                      </div>
                      {#if selectedTags.some(t => t.name === cat.name)}
                        <span class="text-xs text-green-500">已添加</span>
                      {/if}
                    </button>
                  {/each}
                </div>
              </div>
            {/if}
            
            <div class="p-3">
              <p class="text-sm font-medium text-gray-700 mb-2">添加新猫咪</p>
              <div class="space-y-2">
                <input
                  type="text"
                  bind:value={customName}
                  placeholder="猫咪昵称"
                  class="w-full px-3 py-2 bg-cream-50 border border-transparent rounded-xl focus:outline-none focus:border-primary-300 text-sm"
                />
                <select
                  bind:value={customBreed}
                  class="w-full px-3 py-2 bg-cream-50 border border-transparent rounded-xl focus:outline-none focus:border-primary-300 text-sm text-gray-700"
                >
                  <option value="">选择品种</option>
                  {#each catBreeds as breed}
                    <option value={breed}>{breed}</option>
                  {/each}
                </select>
                <input
                  type="number"
                  bind:value={customAge}
                  placeholder="年龄（月）"
                  min="1"
                  max="240"
                  class="w-full px-3 py-2 bg-cream-50 border border-transparent rounded-xl focus:outline-none focus:border-primary-300 text-sm"
                />
                <button
                  class="w-full py-2 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors disabled:opacity-50"
                  on:click={addCustom}
                  disabled={!customName.trim() || !customBreed || !customAge}
                >
                  添加
                </button>
              </div>
            </div>
          </div>
        {/if}
      </div>
    {/if}
  </div>
</div>
