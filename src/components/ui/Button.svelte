<script>
  import Spinner from './Spinner.svelte';

  let {
    variant = 'primary',
    disabled = false,
    loading = false,
    type = 'button',
    onclick,
    children
  } = $props();
</script>

<button
  {type}
  class="btn btn-{variant}"
  disabled={disabled || loading}
  {onclick}
>
  {#if loading}
    <Spinner size="sm" />
  {/if}
  {@render children()}
</button>

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.6rem 1.2rem;
    border: none;
    border-radius: var(--radius);
    font-weight: 500;
    cursor: pointer;
    transition: background-color var(--transition), opacity var(--transition);
    white-space: nowrap;
  }
  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .btn-primary {
    background-color: var(--color-primary);
    color: white;
  }
  .btn-primary:hover:not(:disabled) {
    background-color: var(--color-primary-hover);
  }
  .btn-danger {
    background-color: var(--color-danger);
    color: white;
  }
  .btn-danger:hover:not(:disabled) {
    background-color: var(--color-danger-hover);
  }
  .btn-outline {
    background-color: transparent;
    color: var(--color-text);
    border: 1px solid var(--color-border);
  }
  .btn-outline:hover:not(:disabled) {
    background-color: var(--color-bg);
  }
</style>
