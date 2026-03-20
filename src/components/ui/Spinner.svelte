<script>
  let { size = 'md' } = $props();
</script>

<span class="spinner {size}" role="status" aria-label="Cargando"></span>

<style>
  .spinner {
    display: inline-block;
    border: 3px solid var(--color-border);
    border-top-color: var(--color-primary);
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
  .sm { width: 16px; height: 16px; border-width: 2px; }
  .md { width: 24px; height: 24px; }
  .lg { width: 40px; height: 40px; border-width: 4px; }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
</style>
