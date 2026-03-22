<script>
  import Button from '../ui/Button.svelte';

  let { user, currentUserId, onRoleChange, onDelete } = $props();
  let isSelf = $derived(user._id === currentUserId);
</script>

<tr class="user-row">
  <td>{user.name}</td>
  <td>{user.email}</td>
  <td>
    <select
      class="role-select"
      value={user.role}
      disabled={isSelf}
      onchange={(e) => onRoleChange?.(user._id, e.target.value)}
    >
      <option value="user">Usuario</option>
      <option value="admin">Admin</option>
    </select>
  </td>
  <td class="date">{new Date(user.createdAt).toLocaleDateString('es-ES')}</td>
  <td class="actions">
    {#if !isSelf}
      <Button variant="danger" onclick={() => onDelete?.(user)}>Eliminar</Button>
    {/if}
  </td>
</tr>

<style>
  .user-row td {
    padding: 0.75rem;
    border-bottom: 1px solid var(--color-border);
    vertical-align: middle;
  }
  .role-select {
    padding: 0.35rem 0.5rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    font-size: 0.85rem;
    background: var(--color-surface-2);
    color: var(--color-text);
  }
  .role-select:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .date {
    font-size: 0.85rem;
    color: var(--color-text-muted);
  }
  .actions {
    text-align: right;
  }
</style>
