<script>
  import { getProducts } from '../lib/stores/products.svelte.js';
  import { getAuth } from '../lib/stores/auth.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { push } from 'svelte-spa-router';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import ProductList from '../components/products/ProductList.svelte';
  import ProductFilters from '../components/products/ProductFilters.svelte';
  import ProductSkeleton from '../components/products/ProductSkeleton.svelte';
  import Modal from '../components/ui/Modal.svelte';
  import Button from '../components/ui/Button.svelte';

  const store = getProducts();
  const auth = getAuth();
  const toast = getToast();

  let deleteTarget = $state(null);

  let loaded = false;
  $effect(() => {
    if (!loaded) {
      loaded = true;
      store.loadProducts();
    }
  });

  function handleEdit(product) {
    push(`/products/${product._id}/edit`);
  }

  function handleDeleteClick(product) {
    deleteTarget = product;
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await store.deleteProduct(deleteTarget._id);
      toast.showSuccess('Producto eliminado');
    } catch (err) {
      toast.showError(err.message);
    }
    deleteTarget = null;
  }
</script>

<ProtectedRoute>
  {#snippet children()}
    <div class="page container">
      <div class="page-header">
        <h1>Productos</h1>
        {#if auth.isAdmin}
          <Button onclick={() => push('/products/create')}>Nuevo Producto</Button>
        {/if}
      </div>

      <ProductFilters
        filters={store.filters}
        categories={store.categories}
        onFilterChange={(f) => store.setFilters(f)}
      />

      {#if store.loading}
        <ProductSkeleton />
      {:else}
        <ProductList
          products={store.paginatedProducts}
          onEdit={auth.isAdmin ? handleEdit : undefined}
          onDelete={auth.isAdmin ? handleDeleteClick : undefined}
        />

        {#if store.totalPages > 1}
          <div class="pagination">
            <button
              class="page-btn"
              disabled={store.currentPage <= 1}
              onclick={() => store.setPage(store.currentPage - 1)}
            >
              Anterior
            </button>
            {#each Array.from({ length: store.totalPages }, (_, i) => i + 1) as page}
              <button
                class="page-btn"
                class:active={page === store.currentPage}
                onclick={() => store.setPage(page)}
              >
                {page}
              </button>
            {/each}
            <button
              class="page-btn"
              disabled={store.currentPage >= store.totalPages}
              onclick={() => store.setPage(store.currentPage + 1)}
            >
              Siguiente
            </button>
          </div>
        {/if}
      {/if}
    </div>

    <Modal
      open={deleteTarget !== null}
      title="Eliminar producto"
      onconfirm={confirmDelete}
      oncancel={() => deleteTarget = null}
      confirmText="Eliminar"
    >
      <p>¿Estás seguro de que deseas eliminar <strong>{deleteTarget?.name}</strong>? Esta acción no se puede deshacer.</p>
    </Modal>
  {/snippet}
</ProtectedRoute>

<style>
  .page {
    padding-top: 2rem;
    padding-bottom: 2rem;
  }
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .page-header h1 {
    font-size: 1.5rem;
  }
  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin-top: 2rem;
    flex-wrap: wrap;
  }
  .page-btn {
    padding: 0.4rem 0.8rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface);
    color: var(--color-text-muted);
    font-size: 0.85rem;
    cursor: pointer;
    transition: all var(--transition);
  }
  .page-btn:hover:not(:disabled) {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background: var(--color-primary-dim);
  }
  .page-btn.active {
    background: var(--color-primary);
    color: var(--color-bg);
    border-color: var(--color-primary);
    font-weight: 600;
  }
  .page-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
</style>
