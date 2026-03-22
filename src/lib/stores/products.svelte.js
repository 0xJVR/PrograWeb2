import { productService } from '../services/productService.js';

let products = $state([]);
let selectedProduct = $state(null);
let loading = $state(false);
let error = $state(null);
let filters = $state({
  searchTerm: '',
  category: '',
  minPrice: '',
  maxPrice: ''
});
let currentPage = $state(1);
const pageSize = 6;

let filteredProducts = $derived(() => {
  let result = products;
  const term = filters.searchTerm.toLowerCase();
  if (term) {
    result = result.filter(p => p.name.toLowerCase().includes(term) || p.description?.toLowerCase().includes(term));
  }
  if (filters.category) {
    result = result.filter(p => p.category === filters.category);
  }
  if (filters.minPrice !== '') {
    result = result.filter(p => p.price >= Number(filters.minPrice));
  }
  if (filters.maxPrice !== '') {
    result = result.filter(p => p.price <= Number(filters.maxPrice));
  }
  return result;
});

let categories = $derived(() => {
  const cats = [...new Set(products.map(p => p.category).filter(Boolean))];
  return cats.sort();
});

let productCount = $derived(products.length);

let totalPages = $derived(() => Math.max(1, Math.ceil(filteredProducts().length / pageSize)));

let paginatedProducts = $derived(() => {
  const filtered = filteredProducts();
  const start = (currentPage - 1) * pageSize;
  return filtered.slice(start, start + pageSize);
});

async function loadProducts() {
  loading = true;
  error = null;
  try {
    const data = await productService.getAll();
    if (data) products = data.products || [];
  } catch (err) {
    error = err.message;
  } finally {
    loading = false;
  }
}

async function getProduct(id) {
  loading = true;
  error = null;
  try {
    const data = await productService.getById(id);
    if (data) {
      selectedProduct = data.product || data;
      return selectedProduct;
    }
  } catch (err) {
    error = err.message;
  } finally {
    loading = false;
  }
  return null;
}

async function createProduct(productData) {
  loading = true;
  error = null;
  try {
    const data = await productService.create(productData);
    if (data) {
      const newProduct = data.product || data;
      products = [...products, newProduct];
      return newProduct;
    }
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
  return null;
}

async function updateProduct(id, productData) {
  loading = true;
  error = null;
  try {
    const data = await productService.update(id, productData);
    if (data) {
      const updated = data.product || data;
      products = products.map(p => (p._id === id ? updated : p));
      selectedProduct = updated;
      return updated;
    }
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
  return null;
}

async function deleteProduct(id) {
  loading = true;
  error = null;
  try {
    const data = await productService.delete(id);
    if (data) {
      products = products.filter(p => p._id !== id);
      return true;
    }
  } catch (err) {
    error = err.message;
    throw err;
  } finally {
    loading = false;
  }
  return false;
}

function setFilters(newFilters) {
  filters = { ...filters, ...newFilters };
  currentPage = 1;
}

function setPage(page) {
  currentPage = page;
}

export function getProducts() {
  return {
    get products() { return products; },
    get filteredProducts() { return filteredProducts(); },
    get categories() { return categories(); },
    get selectedProduct() { return selectedProduct; },
    get loading() { return loading; },
    get error() { return error; },
    get filters() { return filters; },
    get productCount() { return productCount; },
    get paginatedProducts() { return paginatedProducts(); },
    get totalPages() { return totalPages(); },
    get currentPage() { return currentPage; },
    loadProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    setFilters,
    setPage
  };
}
