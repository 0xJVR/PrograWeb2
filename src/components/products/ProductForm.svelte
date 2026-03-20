<script>
  import { validateProduct, hasErrors } from '../../lib/utils/validators.js';
  import Input from '../ui/Input.svelte';
  import Button from '../ui/Button.svelte';

  let { initialData = null, onSave, onCancel, loading = false } = $props();

  // svelte-ignore state_referenced_locally
  let name = $state(initialData?.name || '');
  // svelte-ignore state_referenced_locally
  let price = $state(initialData?.price ?? '');
  // svelte-ignore state_referenced_locally
  let description = $state(initialData?.description || '');
  let imageFile = $state(null);
  let errors = $state({});
  // svelte-ignore state_referenced_locally
  let isEditing = initialData !== null;

  function handleSubmit(e) {
    e.preventDefault();
    errors = validateProduct({ name, price, description });
    if (hasErrors(errors)) return;

    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('price', Number(price));
    formData.append('description', description.trim());
    if (imageFile) formData.append('image', imageFile);

    onSave(formData);
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (file) imageFile = file;
  }
</script>

<form class="product-form" onsubmit={handleSubmit}>
  <Input
    label="Nombre"
    value={name}
    error={errors.name}
    placeholder="Nombre del producto"
    required
    oninput={(e) => name = e.target.value}
  />
  <Input
    label="Precio"
    type="number"
    value={price}
    error={errors.price}
    placeholder="0.00"
    required
    oninput={(e) => price = e.target.value}
  />
  <div class="field">
    <label class="label">
      <span>Descripción <span class="required">*</span></span>
      <textarea
        class="textarea"
        class:has-error={errors.description}
        rows="4"
        placeholder="Descripción del producto"
        value={description}
        oninput={(e) => description = e.target.value}
      ></textarea>
    </label>
    {#if errors.description}
      <span class="error">{errors.description}</span>
    {/if}
  </div>
  <div class="field">
    <label class="label">
      <span>Imagen</span>
      <input
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        onchange={handleFileChange}
        class="file-input"
      />
    </label>
    {#if isEditing && initialData?.image}
      <p class="current-image">Imagen actual: {initialData.image.split('/').pop()}</p>
    {/if}
  </div>
  <div class="form-actions">
    <Button variant="outline" onclick={onCancel} type="button">Cancelar</Button>
    <Button type="submit" {loading} disabled={loading}>
      {isEditing ? 'Guardar Cambios' : 'Crear Producto'}
    </Button>
  </div>
</form>

<style>
  .product-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background: var(--color-surface);
    padding: 2rem;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow);
    max-width: 600px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .label {
    font-size: 0.875rem;
    font-weight: 500;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .required { color: var(--color-danger); }
  .textarea {
    padding: 0.6rem 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface);
    resize: vertical;
    outline: none;
    font-family: inherit;
    transition: border-color var(--transition);
  }
  .textarea:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
  .textarea.has-error { border-color: var(--color-danger); }
  .error { font-size: 0.8rem; color: var(--color-danger); }
  .file-input {
    font-size: 0.9rem;
  }
  .current-image {
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }
  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }
</style>
