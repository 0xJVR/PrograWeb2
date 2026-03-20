<script>
  import ProductCard from './ProductCard.svelte';

  let { products = [], onEdit, onDelete } = $props();
</script>

{#if products.length === 0}
  <div class="empty">
    <p>No se encontraron productos.</p>
  </div>
{:else}
  <div class="grid">
    {#each products as product (product._id)}
      <ProductCard {product} {onEdit} {onDelete} />
    {/each}
  </div>
{/if}

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }
  .empty {
    text-align: center;
    padding: 3rem;
    color: var(--color-text-muted);
  }

  @media (max-width: 640px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
