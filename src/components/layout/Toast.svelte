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
    font-size: 0.9rem;
    font-weight: 500;
    box-shadow: var(--shadow-lg);
    animation: slideIn 0.25s ease;
    border: 1px solid;
  }
  .toast-success {
    background-color: rgba(0, 255, 136, 0.1);
    border-color: rgba(0, 255, 136, 0.3);
    color: var(--color-primary);
  }
  .toast-error {
    background-color: rgba(255, 0, 128, 0.1);
    border-color: rgba(255, 0, 128, 0.3);
    color: var(--color-accent);
  }
  .toast-warning {
    background-color: rgba(255, 170, 0, 0.1);
    border-color: rgba(255, 170, 0, 0.3);
    color: var(--color-warning);
  }
  .toast-close {
    background: none;
    border: none;
    color: inherit;
    font-size: 1.25rem;
    cursor: pointer;
    padding: 0;
    line-height: 1;
    opacity: 0.7;
  }
  .toast-close:hover { opacity: 1; }

  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
</style>
