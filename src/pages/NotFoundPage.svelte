<script lang="ts">
  import { navigate } from 'svelte-routing';
  import { Home, ArrowLeft } from 'lucide-svelte';
  import Button from '@/components/common/Button.svelte';

  function goHome() {
    navigate('/');
  }

  function goBack() {
    navigate(-1 as unknown as string);
  }
</script>

<div class="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
  <div class="text-8xl mb-6 animate-float">🐱</div>
  <h1 class="text-4xl font-bold text-gray-800 mb-2">404</h1>
  <p class="text-xl text-gray-600 mb-2">哎呀，迷路啦~</p>
  <p class="text-gray-500 mb-8">这只小猫咪找不到回家的路了，帮帮它吧~</p>
  
  <div class="flex gap-4">
    <Button variant="outline" on:click={goBack}>
      <div class="flex items-center gap-2">
        <ArrowLeft size={16} />
        <span>返回上一页</span>
      </div>
    </Button>
    <Button variant="primary" on:click={goHome}>
      <div class="flex items-center gap-2">
        <Home size={16} />
        <span>回到首页</span>
      </div>
    </Button>
  </div>

  <div class="mt-12 p-6 bg-gradient-to-br from-primary-50 to-sakura-50 rounded-3xl max-w-md">
    <p class="text-sm text-gray-600 leading-relaxed">
      💡 小提示：你可以在喵圈里找到更多可爱的猫咪动态，或者发布你家主子的美照哦~
    </p>
  </div>
</div>
