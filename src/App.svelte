<script lang="ts">
  import { Router, Route, navigate, Link } from 'svelte-routing';
  import AppLayout from '@/components/layout/AppLayout.svelte';
  import { routes } from '@/router';
  import { currentUser } from '@/stores/user';
  import { ui } from '@/stores/ui';

  function handleRouteChange(e: CustomEvent<{ location: { pathname: string } }>) {
    window.scrollTo(0, 0);
    const route = routes.find(r => {
      if (r.path === '*') return false;
      const pathParts = r.path.split('/');
      const locationParts = e.detail.location.pathname.split('/');
      if (pathParts.length !== locationParts.length) return false;
      return pathParts.every((part, i) => part.startsWith(':') || part === locationParts[i]);
    });

    if (route?.requiresAuth && !$currentUser.isLoggedIn) {
      ui.showToast('请先登录哦~', 'warning');
      navigate('/');
    }
  }
</script>

<Router on:routeChange={handleRouteChange}>
  <AppLayout>
    {#each routes as route}
      <Route path={route.path} let:params>
        <svelte:component this={route.component} {...params} />
      </Route>
    {/each}
  </AppLayout>
</Router>
