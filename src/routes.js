import Login from './pages/Login.svelte';
import Register from './pages/Register.svelte';
import Products from './pages/Products.svelte';
import ProductDetailPage from './pages/ProductDetailPage.svelte';
import ProductCreate from './pages/ProductCreate.svelte';
import ProductEdit from './pages/ProductEdit.svelte';
import Profile from './pages/Profile.svelte';
import AdminUsers from './pages/AdminUsers.svelte';
import NotFound from './pages/NotFound.svelte';

export const routes = {
  '/': Products,
  '/login': Login,
  '/register': Register,
  '/products': Products,
  '/products/create': ProductCreate,
  '/products/:id/edit': ProductEdit,
  '/products/:id': ProductDetailPage,
  '/profile': Profile,
  '/admin/users': AdminUsers,
  '*': NotFound
};
