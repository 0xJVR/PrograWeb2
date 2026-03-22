<script>
  import { getAuth } from '../../lib/stores/auth.svelte.js';
  import { router, link } from 'svelte-spa-router';

  const auth = getAuth();

  let menuOpen = $state(false);
  let currentPath = $derived(router.location);

  function isActive(path) {
    if (path === '/products') return currentPath === '/products' || currentPath.startsWith('/products/');
    return currentPath === path;
  }

  function handleLogout() {
    menuOpen = false;
    auth.logout();
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<nav class="navbar">
  <div class="navbar-inner container">
    <a href="/products" use:link class="logo" onclick={closeMenu}>Portal Productos</a>

    <button class="hamburger" onclick={() => menuOpen = !menuOpen} aria-label="Menú">
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>

    <div class="nav-links" class:open={menuOpen}>
      {#if auth.isAuthenticated}
        <a href="/products" use:link class:active={isActive('/products')} onclick={closeMenu}>Productos</a>
        {#if auth.isAdmin}
          <a href="/products/create" use:link class:active={isActive('/products/create')} onclick={closeMenu}>Crear Producto</a>
          <a href="/admin/users" use:link class:active={isActive('/admin/users')} onclick={closeMenu}>Admin Usuarios</a>
        {/if}
        <a href="/profile" use:link class:active={isActive('/profile')} onclick={closeMenu}>Perfil</a>
        <div class="nav-user">
          <span class="user-name">{auth.displayName}</span>
          <button class="btn-logout" onclick={handleLogout}>Cerrar sesión</button>
        </div>
      {:else}
        <a href="/login" use:link class:active={isActive('/login')} onclick={closeMenu}>Login</a>
        <a href="/register" use:link class:active={isActive('/register')} onclick={closeMenu}>Registro</a>
      {/if}
    </div>
  </div>
</nav>

<style>
  .navbar {
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .navbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 56px;
  }
  .logo {
    font-weight: 700;
    font-size: 1.1rem;
    color: var(--color-primary);
    text-decoration: none;
    text-shadow: 0 0 12px rgba(0, 255, 136, 0.3);
  }
  .logo:hover {
    text-decoration: none;
  }
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
  }
  .bar {
    width: 22px;
    height: 2px;
    background: var(--color-text);
    border-radius: 2px;
    transition: background var(--transition);
  }
  .hamburger:hover .bar {
    background: var(--color-primary);
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
  .nav-links a {
    color: var(--color-text-muted);
    text-decoration: none;
    font-size: 0.875rem;
    font-weight: 500;
    padding: 0.35rem 0.65rem;
    border-radius: var(--radius);
    transition: color var(--transition), background var(--transition);
  }
  .nav-links a:hover {
    color: var(--color-primary);
    background: var(--color-primary-dim);
    text-decoration: none;
  }
  .nav-links a.active {
    color: var(--color-primary);
    background: var(--color-primary-dim);
  }
  .nav-user {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-left: 0.5rem;
    padding-left: 1rem;
    border-left: 1px solid var(--color-border);
  }
  .user-name {
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--color-secondary);
  }
  .btn-logout {
    background: none;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 0.35rem 0.75rem;
    font-size: 0.8rem;
    color: var(--color-text-muted);
    cursor: pointer;
    transition: all var(--transition);
  }
  .btn-logout:hover {
    border-color: var(--color-accent);
    color: var(--color-accent);
    background: var(--color-accent-dim);
  }

  @media (max-width: 768px) {
    .hamburger { display: flex; }
    .nav-links {
      display: none;
      position: absolute;
      top: 56px;
      left: 0;
      right: 0;
      background: var(--color-surface);
      flex-direction: column;
      padding: 1rem;
      border-bottom: 1px solid var(--color-border);
      box-shadow: var(--shadow-md);
      gap: 0.25rem;
    }
    .nav-links.open { display: flex; }
    .nav-links a {
      width: 100%;
      padding: 0.6rem 0.75rem;
    }
    .nav-user {
      flex-direction: column;
      align-items: flex-start;
      border-left: none;
      margin-left: 0;
      padding-left: 0;
      padding-top: 0.75rem;
      border-top: 1px solid var(--color-border);
      width: 100%;
    }
  }
</style>
