<script>
  import { getAuth } from '../lib/stores/auth.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { authService } from '../lib/services/authService.js';
  import { validateChangePassword, hasErrors } from '../lib/utils/validators.js';
  import ProtectedRoute from '../components/auth/ProtectedRoute.svelte';
  import Input from '../components/ui/Input.svelte';
  import Button from '../components/ui/Button.svelte';

  const auth = getAuth();
  const toast = getToast();

  let name = $state(auth.user?.name || '');
  let savingProfile = $state(false);

  let currentPassword = $state('');
  let newPassword = $state('');
  let confirmPassword = $state('');
  let passwordErrors = $state({});
  let savingPassword = $state(false);

  async function handleUpdateProfile(e) {
    e.preventDefault();
    if (!name.trim()) return;
    savingProfile = true;
    try {
      const data = await authService.updateProfile({ name: name.trim() });
      if (data) {
        toast.showSuccess('Perfil actualizado');
        await auth.restoreSession();
      }
    } catch (err) {
      toast.showError(err.message);
    } finally {
      savingProfile = false;
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    passwordErrors = validateChangePassword({ currentPassword, newPassword, confirmPassword });
    if (hasErrors(passwordErrors)) return;

    savingPassword = true;
    try {
      const data = await authService.changePassword({ currentPassword, newPassword, confirmPassword });
      if (data) {
        toast.showSuccess('Contraseña actualizada');
        currentPassword = '';
        newPassword = '';
        confirmPassword = '';
      }
    } catch (err) {
      toast.showError(err.message);
    } finally {
      savingPassword = false;
    }
  }
</script>

<ProtectedRoute>
  {#snippet children()}
    <div class="page container">
      <h1>Mi Perfil</h1>

      <div class="profile-sections">
        <section class="card">
          <h2>Información personal</h2>
          <form onsubmit={handleUpdateProfile}>
            <Input
              label="Nombre"
              value={name}
              required
              oninput={(e) => name = e.target.value}
            />
            <div class="field-readonly">
              <span class="label">Email</span>
              <p class="value">{auth.user?.email}</p>
            </div>
            <div class="field-readonly">
              <span class="label">Rol</span>
              <p class="value">{auth.user?.role === 'admin' ? 'Administrador' : 'Usuario'}</p>
            </div>
            <Button type="submit" loading={savingProfile} disabled={savingProfile}>
              Guardar Cambios
            </Button>
          </form>
        </section>

        <section class="card">
          <h2>Cambiar Contraseña</h2>
          <form onsubmit={handleChangePassword}>
            <Input
              label="Contraseña actual"
              type="password"
              value={currentPassword}
              error={passwordErrors.currentPassword}
              required
              oninput={(e) => currentPassword = e.target.value}
            />
            <Input
              label="Nueva contraseña"
              type="password"
              value={newPassword}
              error={passwordErrors.newPassword}
              placeholder="Mínimo 6 caracteres"
              required
              oninput={(e) => newPassword = e.target.value}
            />
            <Input
              label="Confirmar nueva contraseña"
              type="password"
              value={confirmPassword}
              error={passwordErrors.confirmPassword}
              required
              oninput={(e) => confirmPassword = e.target.value}
            />
            <Button type="submit" loading={savingPassword} disabled={savingPassword}>
              Cambiar Contraseña
            </Button>
          </form>
        </section>
      </div>
    </div>
  {/snippet}
</ProtectedRoute>

<style>
  .page { padding-top: 2rem; padding-bottom: 2rem; }
  h1 { font-size: 1.5rem; margin-bottom: 1.5rem; color: var(--color-text); }
  .profile-sections {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 1.5rem;
  }
  .card {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    padding: 1.5rem;
    border-radius: var(--radius-lg);
  }
  .card h2 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: var(--color-secondary);
  }
  .card form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .field-readonly {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text-muted);
  }
  .value {
    font-size: 0.9rem;
    color: var(--color-text);
  }
</style>
