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

  $effect(() => {
    store.loadProducts();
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
          products={store.filteredProducts}
          onEdit={auth.isAdmin ? handleEdit : undefined}
          onDelete={auth.isAdmin ? handleDeleteClick : undefined}
        />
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
</style>
