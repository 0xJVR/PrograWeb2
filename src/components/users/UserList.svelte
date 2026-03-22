<script>
  import UserRow from './UserRow.svelte';

  let { users = [], currentUserId, onRoleChange, onDelete } = $props();
</script>

<div class="table-wrapper">
  <table class="user-table">
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Email</th>
        <th>Rol</th>
        <th>Registrado</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {#each users as user (user._id)}
        <UserRow {user} {currentUserId} {onRoleChange} {onDelete} />
      {/each}
    </tbody>
  </table>
  {#if users.length === 0}
    <p class="empty">No hay usuarios.</p>
  {/if}
</div>

<style>
  .table-wrapper {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    overflow-x: auto;
  }
  .user-table {
    width: 100%;
    border-collapse: collapse;
  }
  .user-table th {
    text-align: left;
    padding: 0.75rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--color-text-muted);
    border-bottom: 2px solid var(--color-border);
    white-space: nowrap;
  }
  .empty {
    text-align: center;
    padding: 2rem;
    color: var(--color-text-muted);
  }
</style>
