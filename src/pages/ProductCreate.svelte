<script>
  import { getProducts } from '../lib/stores/products.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { push } from 'svelte-spa-router';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import ProductForm from '../components/products/ProductForm.svelte';

  const store = getProducts();
  const toast = getToast();

  let saving = $state(false);

  async function handleSave(formData) {
    saving = true;
    try {
      await store.createProduct(formData);
      toast.showSuccess('Producto creado exitosamente');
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
      <h1>Crear Producto</h1>
      <ProductForm
        onSave={handleSave}
        onCancel={() => push('/products')}
        loading={saving}
      />
    </div>
  {/snippet}
</ProtectedRoute>

<style>
  .page { padding-top: 2rem; padding-bottom: 2rem; }
  h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
</style>
