<script>
  import Button from '../ui/Button.svelte';

  let { product, isAdmin = false, onEdit, onDelete } = $props();

  function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD' }).format(price);
  }
</script>

<div class="detail">
  <div class="detail-image">
    {#if product.image}
      <img src={product.image} alt={product.name} />
    {:else}
      <div class="no-image">Sin imagen</div>
    {/if}
  </div>
  <div class="detail-info">
    <h1>{product.name}</h1>
    <p class="price">{formatPrice(product.price)}</p>
    {#if product.category}
      <span class="badge">{product.category}</span>
    {/if}
    <p class="description">{product.description || 'Sin descripción'}</p>
    {#if product.createdAt}
      <p class="meta">Creado: {new Date(product.createdAt).toLocaleDateString('es-ES')}</p>
    {/if}
    {#if isAdmin}
      <div class="actions">
        <Button variant="primary" onclick={() => onEdit?.(product)}>Editar</Button>
        <Button variant="danger" onclick={() => onDelete?.(product)}>Eliminar</Button>
      </div>
    {/if}
  </div>
</div>

<style>
  .detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    background: var(--color-surface);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow);
  }
  .detail-image {
    min-height: 350px;
    background: var(--color-bg);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .detail-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .no-image {
    color: var(--color-text-muted);
  }
  .detail-info {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .detail-info h1 {
    font-size: 1.5rem;
  }
  .price {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-primary);
  }
  .badge {
    display: inline-block;
    background: rgba(37, 99, 235, 0.1);
    color: var(--color-primary);
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 500;
    width: fit-content;
  }
  .description {
    color: var(--color-text-muted);
    line-height: 1.6;
  }
  .meta {
    font-size: 0.85rem;
    color: var(--color-text-muted);
  }
  .actions {
    display: flex;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  @media (max-width: 768px) {
    .detail {
      grid-template-columns: 1fr;
    }
    .detail-image {
      min-height: 250px;
    }
  }
</style>
