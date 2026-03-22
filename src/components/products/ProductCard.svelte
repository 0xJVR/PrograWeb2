<script>
  import { link } from 'svelte-spa-router';
  import Button from '../ui/Button.svelte';

  let { product, onEdit, onDelete } = $props();

  let imageUrl = $derived(
    product.image
      ? (product.image.startsWith('http') ? product.image : product.image)
      : null
  );

  function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD' }).format(price);
  }
</script>

<div class="card">
  <a href="/products/{product._id}" use:link class="card-link">
    <div class="card-img">
      {#if imageUrl}
        <img src={imageUrl} alt={product.name} />
      {:else}
        <div class="no-image">Sin imagen</div>
      {/if}
    </div>
    <div class="card-body">
      <h3 class="card-title">{product.name}</h3>
      <div class="card-meta">
        <p class="card-price">{formatPrice(product.price)}</p>
        <span class="status-badge" class:active={product.active !== false} class:inactive={product.active === false}>
          {product.active !== false ? 'Activo' : 'Inactivo'}
        </span>
      </div>
      {#if product.description}
        <p class="card-desc">{product.description.slice(0, 80)}{product.description.length > 80 ? '...' : ''}</p>
      {/if}
    </div>
  </a>
  {#if onEdit || onDelete}
    <div class="card-actions">
      {#if onEdit}
        <Button variant="outline" onclick={() => onEdit(product)}>Editar</Button>
      {/if}
      {#if onDelete}
        <Button variant="danger" onclick={() => onDelete(product)}>Eliminar</Button>
      {/if}
    </div>
  {/if}
</div>

<style>
  .card {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    transition: all 0.25s ease;
    display: flex;
    flex-direction: column;
  }
  .card:hover {
    border-color: var(--color-primary);
    box-shadow: var(--glow-primary);
    transform: translateY(-3px);
  }
  .card-link {
    text-decoration: none;
    color: inherit;
    flex: 1;
  }
  .card-link:hover {
    text-decoration: none;
  }
  .card-img {
    width: 100%;
    height: 200px;
    overflow: hidden;
    background: var(--color-surface-2);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  .card:hover .card-img img {
    transform: scale(1.05);
  }
  .no-image {
    color: var(--color-text-muted);
    font-size: 0.9rem;
  }
  .card-body {
    padding: 1rem;
  }
  .card-title {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
    color: var(--color-text);
  }
  .card-price {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--color-primary);
    margin-bottom: 0.5rem;
  }
  .card-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .status-badge {
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.2rem 0.5rem;
    border-radius: 999px;
    white-space: nowrap;
  }
  .status-badge.active {
    background: rgba(0, 255, 136, 0.1);
    color: var(--color-success);
    border: 1px solid rgba(0, 255, 136, 0.3);
  }
  .status-badge.inactive {
    background: rgba(255, 51, 85, 0.1);
    color: var(--color-danger);
    border: 1px solid rgba(255, 51, 85, 0.3);
  }
  .card-desc {
    font-size: 0.85rem;
    color: var(--color-text-muted);
    line-height: 1.4;
  }
  .card-actions {
    padding: 0 1rem 1rem;
    display: flex;
    gap: 0.5rem;
  }
</style>
