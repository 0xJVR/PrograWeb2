<script>
  let {
    label = '',
    type = 'text',
    value = '',
    error = '',
    required = false,
    placeholder = '',
    oninput,
    disabled = false
  } = $props();
</script>

<div class="field">
  <label class="label">
    {#if label}
      <span class="label-text">
        {label}
        {#if required}<span class="required">*</span>{/if}
      </span>
    {/if}
    <input
      class="input"
      class:has-error={error}
      {type}
      {value}
      {placeholder}
      {required}
      {disabled}
      {oninput}
    />
  </label>
  {#if error}
    <span class="error">{error}</span>
  {/if}
</div>

<style>
  .field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-muted);
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }
  .required {
    color: var(--color-accent);
  }
  .input {
    padding: 0.65rem 0.85rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface-2);
    color: var(--color-text);
    transition: border-color var(--transition), box-shadow var(--transition);
    outline: none;
  }
  .input:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px var(--color-primary-dim);
  }
  .input::placeholder {
    color: var(--color-text-muted);
    opacity: 0.5;
  }
  .input.has-error {
    border-color: var(--color-accent);
  }
  .error {
    font-size: 0.8rem;
    color: var(--color-accent);
  }
</style>
