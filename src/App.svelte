<script>
  import Router from 'svelte-spa-router';
  import { routes } from './routes.js';
  import { getAuth } from './lib/stores/auth.svelte.js';
  import Navbar from './components/layout/Navbar.svelte';
  import Footer from './components/layout/Footer.svelte';
  import Toast from './components/layout/Toast.svelte';

  const auth = getAuth();
  auth.restoreSession();
</script>

<Navbar />
<main class="main-content">
  <Router {routes} />
</main>
<Footer />
<Toast />

<style>
  .main-content {
    flex: 1;
  }
</style>
