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
    padding: 0.6rem 1.4rem;
    border: none;
    border-radius: var(--radius);
    font-weight: 600;
    cursor: pointer;
    transition: all var(--transition);
    white-space: nowrap;
    letter-spacing: 0.01em;
  }
  .btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .btn-primary {
    background-color: var(--color-primary);
    color: #000;
  }
  .btn-primary:hover:not(:disabled) {
    background-color: var(--color-primary-hover);
    box-shadow: var(--glow-primary);
  }
  .btn-danger {
    background-color: var(--color-accent);
    color: #fff;
  }
  .btn-danger:hover:not(:disabled) {
    background-color: var(--color-accent-hover);
    box-shadow: var(--glow-accent);
  }
  .btn-outline {
    background-color: transparent;
    color: var(--color-text);
    border: 1px solid var(--color-border-light);
  }
  .btn-outline:hover:not(:disabled) {
    border-color: var(--color-secondary);
    color: var(--color-secondary);
    background-color: var(--color-secondary-dim);
  }
</style>
