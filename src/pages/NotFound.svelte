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
    font-size: 5rem;
    font-weight: 800;
    color: var(--color-accent);
    text-shadow: 0 0 30px rgba(255, 0, 128, 0.3);
  }
  p {
    color: var(--color-text-muted);
    font-size: 1.1rem;
  }
</style>
