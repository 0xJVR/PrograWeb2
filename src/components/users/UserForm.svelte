<script>
  import Input from '../ui/Input.svelte';
  import Button from '../ui/Button.svelte';

  let { user, onSave, onCancel, loading = false } = $props();

  let name = $state(user?.name || '');
  let role = $state(user?.role || 'user');

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), role });
  }
</script>

<form class="user-form" onsubmit={handleSubmit}>
  <Input
    label="Nombre"
    value={name}
    required
    oninput={(e) => name = e.target.value}
  />
  <div class="field">
    <label class="label">Rol</label>
    <select class="select" bind:value={role}>
      <option value="user">Usuario</option>
      <option value="admin">Admin</option>
    </select>
  </div>
  <div class="form-actions">
    <Button variant="outline" onclick={onCancel} type="button">Cancelar</Button>
    <Button type="submit" {loading} disabled={loading}>Guardar</Button>
  </div>
</form>

<style>
  .user-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-muted);
  }
  .select {
    padding: 0.6rem 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface-2);
    color: var(--color-text);
    outline: none;
  }
  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
  }
</style>
