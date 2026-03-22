<script>
  import { getUsers } from '../lib/stores/users.svelte.js';
  import { getAuth } from '../lib/stores/auth.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import UserList from '../components/users/UserList.svelte';
  import Spinner from '../components/ui/Spinner.svelte';
  import Modal from '../components/ui/Modal.svelte';

  const store = getUsers();
  const auth = getAuth();
  const toast = getToast();

  let deleteTarget = $state(null);

  $effect(() => {
    store.loadUsers();
  });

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
        <h1>Gestión de Usuarios</h1>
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
  {/snippet}
</ProtectedRoute>

<style>
  .page { padding-top: 2rem; padding-bottom: 2rem; }
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .page-header h1 { font-size: 1.5rem; }
  .stats {
    display: flex;
    gap: 1rem;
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
</style>
