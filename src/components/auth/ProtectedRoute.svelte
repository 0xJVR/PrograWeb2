<script>
  import { getAuth } from '../../lib/stores/auth.svelte.js';
  import { push } from 'svelte-spa-router';
  import Spinner from '../ui/Spinner.svelte';

  let { requiredRole = null, children } = $props();

  const auth = getAuth();

  let checked = $derived(!auth.loading);

  $effect(() => {
    if (!auth.loading && !auth.isAuthenticated) {
      push('/login');
    }
  });

  $effect(() => {
    if (!auth.loading && auth.isAuthenticated && requiredRole === 'admin' && !auth.isAdmin) {
      push('/products');
    }
  });
</script>

{#if !checked}
  <div class="loading-page">
    <Spinner size="lg" />
  </div>
{:else if auth.isAuthenticated && (requiredRole !== 'admin' || auth.isAdmin)}
  {@render children()}
{/if}

<style>
  .loading-page {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
  }
</style>
