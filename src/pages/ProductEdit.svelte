<script>
  import { getProducts } from '../lib/stores/products.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { push } from 'svelte-spa-router';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import ProductForm from '../components/products/ProductForm.svelte';
  import Spinner from '../components/ui/Spinner.svelte';

  let { params = {} } = $props();
  const store = getProducts();
  const toast = getToast();

  let product = $state(null);
  let loading = $state(true);
  let saving = $state(false);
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

  async function handleSave(formData) {
    saving = true;
    try {
      await store.updateProduct(params.id, formData);
      toast.showSuccess('Producto actualizado');
      push('/products');
    } catch (err) {
      toast.showError(err.message);
    } finally {
      saving = false;
    }
  }
</script>

<ProtectedRoute requiredRole="admin">
  {#snippet children()}
    <div class="page container">
      <h1>Editar Producto</h1>
      {#if loading}
        <div class="center"><Spinner size="lg" /></div>
      {:else if product}
        <ProductForm
          initialData={product}
          onSave={handleSave}
          onCancel={() => push('/products')}
          loading={saving}
        />
      {:else}
        <p>Producto no encontrado.</p>
      {/if}
    </div>
  {/snippet}
</ProtectedRoute>

<style>
  .page { padding-top: 2rem; padding-bottom: 2rem; }
  h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
  .center { display: flex; justify-content: center; min-height: 30vh; align-items: center; }
</style>
