<script>
  import { getProducts } from '../lib/stores/products.svelte.js';
  import { getAuth } from '../lib/stores/auth.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { push } from 'svelte-spa-router';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import ProductDetail from '../components/products/ProductDetail.svelte';
  import Spinner from '../components/ui/Spinner.svelte';
  import Modal from '../components/ui/Modal.svelte';

  let { params = {} } = $props();
  const store = getProducts();
  const auth = getAuth();
  const toast = getToast();

  let product = $state(null);
  let loading = $state(true);
  let showDeleteModal = $state(false);
  let lastLoadedId = null;

  $effect(() => {
    if (params.id && params.id !== lastLoadedId) {
      lastLoadedId = params.id;
      loadProduct(params.id);
    }
  });

  async function loadProduct(id) {
    loading = true;
    product = await store.getProduct(id);
    loading = false;
  }

  function handleEdit() {
    push(`/products/${params.id}/edit`);
  }

  async function confirmDelete() {
    try {
      await store.deleteProduct(params.id);
      toast.showSuccess('Producto eliminado');
      push('/products');
    } catch (err) {
      toast.showError(err.message);
    }
    showDeleteModal = false;
  }
</script>

<ProtectedRoute>
  {#snippet children()}
    <div class="page container">
      {#if loading}
        <div class="center">
          <Spinner size="lg" />
        </div>
      {:else if product}
        <ProductDetail
          {product}
          isAdmin={auth.isAdmin}
          onEdit={handleEdit}
          onDelete={() => showDeleteModal = true}
        />
      {:else}
        <div class="center">
          <p>Producto no encontrado.</p>
        </div>
      {/if}
    </div>

    <Modal
      open={showDeleteModal}
      title="Eliminar producto"
      onconfirm={confirmDelete}
      oncancel={() => showDeleteModal = false}
      confirmText="Eliminar"
    >
      <p>¿Estás seguro de que deseas eliminar <strong>{product?.name}</strong>?</p>
    </Modal>
  {/snippet}
</ProtectedRoute>

<style>
  .page { padding-top: 2rem; padding-bottom: 2rem; }
  .center { display: flex; justify-content: center; align-items: center; min-height: 40vh; }
</style>
