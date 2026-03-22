<script>
  import { getUsers } from '../lib/stores/users.svelte.js';
  import { getAuth } from '../lib/stores/auth.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { isValidEmail } from '../lib/utils/validators.js';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import UserList from '../components/users/UserList.svelte';
  import Spinner from '../components/ui/Spinner.svelte';
  import Modal from '../components/ui/Modal.svelte';
  import Input from '../components/ui/Input.svelte';
  import Button from '../components/ui/Button.svelte';

  const store = getUsers();
  const auth = getAuth();
  const toast = getToast();

  let deleteTarget = $state(null);
  let showCreateModal = $state(false);
  let newName = $state('');
  let newEmail = $state('');
  let newPassword = $state('');
  let newRole = $state('user');
  let createErrors = $state({});
  let creating = $state(false);

  let loaded = false;
  $effect(() => {
    if (!loaded) {
      loaded = true;
      store.loadUsers();
    }
  });

  function openCreateModal() {
    newName = '';
    newEmail = '';
    newPassword = '';
    newRole = 'user';
    createErrors = {};
    showCreateModal = true;
  }

  async function handleCreateUser() {
    createErrors = {};
    if (!newName.trim()) createErrors.name = 'El nombre es obligatorio';
    if (!newEmail.trim()) createErrors.email = 'El email es obligatorio';
    else if (!isValidEmail(newEmail)) createErrors.email = 'Email no válido';
    if (!newPassword) createErrors.password = 'La contraseña es obligatoria';
    else if (newPassword.length < 6) createErrors.password = 'Mínimo 6 caracteres';
    if (Object.keys(createErrors).length > 0) return;

    creating = true;
    try {
      await store.createUser({ name: newName.trim(), email: newEmail.trim(), password: newPassword, role: newRole });
      toast.showSuccess('Usuario creado');
      showCreateModal = false;
    } catch (err) {
      toast.showError(err.message);
    } finally {
      creating = false;
    }
  }

  async function handleRoleChange(id, newRole) {
    try {
      await store.changeRole(id, newRole);
      toast.showSuccess('Rol actualizado');
    } catch (err) {
      toast.showError(err.message);
      store.loadUsers();
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    try {
      await store.deleteUser(deleteTarget._id);
      toast.showSuccess('Usuario eliminado');
    } catch (err) {
      toast.showError(err.message);
    }
    deleteTarget = null;
  }
</script>

<ProtectedRoute requiredRole="admin">
  {#snippet children()}
    <div class="page container">
      <div class="page-header">
        <div class="header-top">
          <h1>Gestión de Usuarios</h1>
          <Button onclick={openCreateModal}>Nuevo Usuario</Button>
        </div>
        <div class="stats">
          <span class="stat">Total: {store.userCount}</span>
          <span class="stat">Admins: {store.adminCount}</span>
          <span class="stat">Usuarios: {store.regularUserCount}</span>
        </div>
      </div>

      {#if store.loading}
        <div class="center"><Spinner size="lg" /></div>
      {:else}
        <UserList
          users={store.users}
          currentUserId={auth.user?.id || auth.user?._id}
          onRoleChange={handleRoleChange}
          onDelete={(user) => deleteTarget = user}
        />
      {/if}
    </div>

    <Modal
      open={deleteTarget !== null}
      title="Eliminar usuario"
      onconfirm={confirmDelete}
      oncancel={() => deleteTarget = null}
      confirmText="Eliminar"
    >
      <p>¿Estás seguro de que deseas eliminar a <strong>{deleteTarget?.name}</strong>?</p>
    </Modal>

    {#if showCreateModal}
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="modal-backdrop" onclick={() => showCreateModal = false} role="presentation">
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <!-- svelte-ignore a11y_interactive_supports_focus -->
        <div class="modal-box" onclick={(e) => e.stopPropagation()} role="dialog">
          <h2>Nuevo Usuario</h2>
          <form class="create-form" onsubmit={(e) => { e.preventDefault(); handleCreateUser(); }}>
            <Input label="Nombre" value={newName} error={createErrors.name} required oninput={(e) => newName = e.target.value} />
            <Input label="Email" type="email" value={newEmail} error={createErrors.email} required oninput={(e) => newEmail = e.target.value} />
            <Input label="Contraseña" type="password" value={newPassword} error={createErrors.password} placeholder="Mínimo 6 caracteres" required oninput={(e) => newPassword = e.target.value} />
            <div class="field">
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <label class="label">Rol</label>
              <select class="select" value={newRole} onchange={(e) => newRole = e.target.value}>
                <option value="user">Usuario</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div class="form-actions">
              <Button variant="outline" type="button" onclick={() => showCreateModal = false}>Cancelar</Button>
              <Button type="submit" loading={creating} disabled={creating}>Crear Usuario</Button>
            </div>
          </form>
        </div>
      </div>
    {/if}
  {/snippet}
</ProtectedRoute>

<style>
  .page { padding-top: 2rem; padding-bottom: 2rem; }
  .page-header {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .header-top h1 { font-size: 1.5rem; }
  .stats {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .stat {
    font-size: 0.85rem;
    color: var(--color-secondary);
    background: var(--color-secondary-dim);
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    border: 1px solid rgba(0, 204, 255, 0.2);
  }
  .center { display: flex; justify-content: center; min-height: 30vh; align-items: center; }
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 200;
  }
  .modal-box {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: 2rem;
    width: 90%;
    max-width: 450px;
  }
  .modal-box h2 {
    font-size: 1.2rem;
    margin-bottom: 1.25rem;
    color: var(--color-text);
  }
  .create-form {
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
    margin-top: 0.5rem;
  }
</style>
