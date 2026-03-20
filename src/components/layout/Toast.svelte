<script>
  import { getToast } from '../../lib/stores/toast.svelte.js';
  const toast = getToast();
</script>

{#if toast.toasts.length > 0}
  <div class="toast-container">
    {#each toast.toasts as t (t.id)}
      <div class="toast toast-{t.type}">
        <span class="toast-msg">{t.message}</span>
        <button class="toast-close" onclick={() => toast.removeToast(t.id)}>&times;</button>
      </div>
    {/each}
  </div>
{/if}

<style>
  .toast-container {
    position: fixed;
    top: 1rem;
    right: 1rem;
    z-index: 2000;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    max-width: 380px;
    width: 100%;
  }
  .toast {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    border-radius: var(--radius);
    color: white;
    font-size: 0.9rem;
    box-shadow: var(--shadow-lg);
    animation: slideIn 0.25s ease;
  }
  .toast-success { background-color: var(--color-success); }
  .toast-error { background-color: var(--color-danger); }
  .toast-warning { background-color: var(--color-warning); }
  .toast-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.25rem;
    cursor: pointer;
    padding: 0;
    line-height: 1;
    opacity: 0.8;
  }
  .toast-close:hover { opacity: 1; }

  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
</style>
