<script lang="ts">
  import { navigate } from 'svelte-routing';
  import { Search, Bell, Plus, Home, Hash, User, MessageCircle } from 'lucide-svelte';
  import { uiStore } from '@/stores/ui';
  import { currentUser } from '@/stores/user';
  import Avatar from '@/components/common/Avatar.svelte';
  import Button from '@/components/common/Button.svelte';
  
  let searchValue = '';
  
  function handleSearch(e: Event) {
    e.preventDefault();
    if (searchValue.trim()) {
      console.log('Search:', searchValue);
    }
  }
  
  function goToHome() {
    navigate('/');
    uiStore.setActiveTab('home');
  }
  
  function goToTopic() {
    navigate('/topic');
    uiStore.setActiveTab('topic');
  }
  
  function goToProfile() {
    if ($currentUser) {
      navigate(`/profile/${$currentUser.id}`);
      uiStore.setActiveTab('profile');
    } else {
      uiStore.openLoginModal();
    }
  }
  
  function goToMessage() {
    navigate('/message');
    uiStore.setActiveTab('message');
  }
  
  function openPost() {
    if ($currentUser) {
      navigate('/post');
    } else {
      uiStore.openLoginModal();
    }
  }
</script>

<nav class="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-primary-100">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
    <button type="button" class="flex items-center gap-2 cursor-pointer" on:click={goToHome}>
      <div class="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl flex items-center justify-center shadow-lg">
        <span class="text-2xl">🐱</span>
      </div>
      <h1 class="text-xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent hidden sm:block">
        喵圈
      </h1>
    </button>
    
    <form on:submit={handleSearch} class="hidden md:flex flex-1 max-w-md mx-8">
      <div class="relative w-full">
        <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          bind:value={searchValue}
          placeholder="搜索猫咪、话题、用户..."
          class="w-full pl-12 pr-4 py-2.5 bg-cream-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-primary-300 focus:bg-white transition-all duration-200"
        />
      </div>
    </form>
    
    <div class="flex items-center gap-1 sm:gap-2">
      <button
        class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 {uiStore.activeTab === 'home' ? 'text-primary-500 bg-primary-50 font-medium' : 'text-gray-600 hover:text-primary-500 hover:bg-primary-50'}"
        on:click={goToHome}
      >
        <Home size={20} />
        <span class="hidden lg:inline">首页</span>
      </button>
      
      <button
        class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 {uiStore.activeTab === 'topic' ? 'text-primary-500 bg-primary-50 font-medium' : 'text-gray-600 hover:text-primary-500 hover:bg-primary-50'}"
        on:click={goToTopic}
      >
        <Hash size={20} />
        <span class="hidden lg:inline">话题</span>
      </button>
      
      <button
        class="relative p-2 rounded-xl text-gray-600 hover:text-primary-500 hover:bg-primary-50 transition-all duration-200"
        on:click={goToMessage}
      >
        <Bell size={20} />
        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
      </button>
      
      <Button size="sm" class="hidden sm:flex" on:click={openPost}>
        <Plus size={18} />
        <span class="hidden lg:inline">发布</span>
      </Button>
      
      <div class="relative">
        {#if $currentUser}
          <button type="button" class="cursor-pointer" on:click={goToProfile}>
            <Avatar src={$currentUser.avatar} alt={$currentUser.username} size="sm" verified={$currentUser.isVerified} />
          </button>
        {:else}
          <Button size="sm" variant="outline" on:click={() => uiStore.openLoginModal()}>
            登录
          </Button>
        {/if}
      </div>
    </div>
  </div>
  
  <div class="md:hidden flex items-center justify-around py-2 border-t border-gray-100 bg-white">
    <button class="flex flex-col items-center gap-1 p-2 rounded-xl {uiStore.activeTab === 'home' ? 'text-primary-500' : 'text-gray-500'}" on:click={goToHome}>
      <Home size={22} />
      <span class="text-xs">首页</span>
    </button>
    
    <button class="flex flex-col items-center gap-1 p-2 rounded-xl {uiStore.activeTab === 'topic' ? 'text-primary-500' : 'text-gray-500'}" on:click={goToTopic}>
      <Hash size={22} />
      <span class="text-xs">话题</span>
    </button>
    
    <button class="p-3 -mt-6 bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl shadow-lg text-white" on:click={openPost}>
      <Plus size={24} />
    </button>
    
    <button class="flex flex-col items-center gap-1 p-2 rounded-xl {uiStore.activeTab === 'message' ? 'text-primary-500' : 'text-gray-500'}" on:click={goToMessage}>
      <MessageCircle size={22} />
      <span class="text-xs">消息</span>
    </button>
    
    <button class="flex flex-col items-center gap-1 p-2 rounded-xl {uiStore.activeTab === 'profile' ? 'text-primary-500' : 'text-gray-500'}" on:click={goToProfile}>
      <User size={22} />
      <span class="text-xs">我的</span>
    </button>
  </div>
</nav>
