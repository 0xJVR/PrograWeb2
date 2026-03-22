<script>
  import Button from './Button.svelte';

  let {
    open = false,
    title = 'Confirmar',
    onconfirm,
    oncancel,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'danger',
    children
  } = $props();

  function handleKeydown(e) {
    if (e.key === 'Escape' && open) oncancel?.();
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div class="overlay" onclick={oncancel} role="presentation">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_interactive_supports_focus -->
    <div class="modal" onclick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
      <h3 class="modal-title">{title}</h3>
      <div class="modal-body">
        {#if children}
          {@render children()}
        {/if}
      </div>
      <div class="modal-actions">
        <Button variant="outline" onclick={oncancel}>{cancelText}</Button>
        <Button {variant} onclick={onconfirm}>{confirmText}</Button>
      </div>
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 1rem;
  }
  .modal {
    background: var(--color-surface-2);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: 1.5rem;
    max-width: 420px;
    width: 100%;
    box-shadow: var(--shadow-lg);
  }
  .modal-title {
    font-size: 1.125rem;
    margin-bottom: 0.75rem;
  }
  .modal-body {
    color: var(--color-text-muted);
    margin-bottom: 1.25rem;
    font-size: 0.925rem;
  }
  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
  }
</style>
