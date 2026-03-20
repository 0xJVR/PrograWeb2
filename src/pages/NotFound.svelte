<script>
  import { link } from 'svelte-spa-router';
  import Button from '../components/ui/Button.svelte';
</script>

<div class="not-found">
  <h1>404</h1>
  <p>Página no encontrada</p>
  <a href="/products" use:link>
    <Button>Volver a Productos</Button>
  </a>
</div>

<style>
  .not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
    gap: 1rem;
    text-align: center;
  }
  h1 {
    font-size: 4rem;
    color: var(--color-text-muted);
  }
  p {
    color: var(--color-text-muted);
    font-size: 1.1rem;
  }
</style>
