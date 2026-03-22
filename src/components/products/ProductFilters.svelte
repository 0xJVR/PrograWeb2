<script>
  let { filters, categories = [], onFilterChange } = $props();

  function handleInput(field, value) {
    onFilterChange({ ...filters, [field]: value });
  }
</script>

<div class="filters">
  <div class="filter-group">
    <input
      class="filter-input"
      type="text"
      placeholder="Buscar por nombre..."
      value={filters.searchTerm}
      oninput={(e) => handleInput('searchTerm', e.target.value)}
    />
  </div>
  {#if categories.length > 0}
    <div class="filter-group">
      <select
        class="filter-select"
        value={filters.category}
        onchange={(e) => handleInput('category', e.target.value)}
      >
        <option value="">Todas las categorías</option>
        {#each categories as cat}
          <option value={cat}>{cat}</option>
        {/each}
      </select>
    </div>
  {/if}
  <div class="filter-group price-range">
    <input
      class="filter-input small"
      type="number"
      placeholder="Precio mín"
      value={filters.minPrice}
      oninput={(e) => handleInput('minPrice', e.target.value)}
    />
    <span class="separator">-</span>
    <input
      class="filter-input small"
      type="number"
      placeholder="Precio máx"
      value={filters.maxPrice}
      oninput={(e) => handleInput('maxPrice', e.target.value)}
    />
  </div>
</div>

<style>
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    align-items: center;
  }
  .filter-input, .filter-select {
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface-2);
    color: var(--color-text);
    font-size: 0.9rem;
    outline: none;
    transition: border-color var(--transition), box-shadow var(--transition);
  }
  .filter-input::placeholder {
    color: var(--color-text-muted);
    opacity: 0.5;
  }
  .filter-input:focus, .filter-select:focus {
    border-color: var(--color-secondary);
    box-shadow: 0 0 0 3px var(--color-secondary-dim);
  }
  .price-range {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .filter-input.small {
    width: 110px;
  }
  .separator {
    color: var(--color-text-muted);
  }

  @media (max-width: 640px) {
    .filters { flex-direction: column; }
    .filter-input, .filter-select { width: 100%; }
    .price-range { width: 100%; }
    .filter-input.small { flex: 1; }
  }
</style>
