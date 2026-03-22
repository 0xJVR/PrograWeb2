<script>
  import { getAuth } from '../lib/stores/auth.svelte.js';
  import { getToast } from '../lib/stores/toast.svelte.js';
  import { validateRegister, hasErrors } from '../lib/utils/validators.js';
  import { link } from 'svelte-spa-router';
  import Input from '../components/ui/Input.svelte';
  import Button from '../components/ui/Button.svelte';

  const auth = getAuth();
  const toast = getToast();

  let name = $state('');
  let email = $state('');
  let password = $state('');
  let confirmPassword = $state('');
  let errors = $state({});
  let submitting = $state(false);

  async function handleSubmit(e) {
    e.preventDefault();
    errors = validateRegister({ name, email, password, confirmPassword });
    if (hasErrors(errors)) return;

    submitting = true;
    try {
      await auth.register({ name, email, password });
      toast.showSuccess('Cuenta creada exitosamente!');
    } catch (err) {
      toast.showError(err.message);
    } finally {
      submitting = false;
    }
  }
</script>

<div class="auth-page">
  <form class="auth-form" onsubmit={handleSubmit}>
    <h1>Crear Cuenta</h1>
    <Input
      label="Nombre"
      value={name}
      error={errors.name}
      placeholder="Tu nombre"
      required
      oninput={(e) => name = e.target.value}
    />
    <Input
      label="Email"
      type="email"
      value={email}
      error={errors.email}
      placeholder="correo@ejemplo.com"
      required
      oninput={(e) => email = e.target.value}
    />
    <Input
      label="Contraseña"
      type="password"
      value={password}
      error={errors.password}
      placeholder="Mínimo 6 caracteres"
      required
      oninput={(e) => password = e.target.value}
    />
    <Input
      label="Confirmar Contraseña"
      type="password"
      value={confirmPassword}
      error={errors.confirmPassword}
      placeholder="Repite tu contraseña"
      required
      oninput={(e) => confirmPassword = e.target.value}
    />
    <Button type="submit" loading={submitting} disabled={submitting}>
      Registrarse
    </Button>
    <p class="auth-link">
      ¿Ya tienes cuenta? <a href="/login" use:link>Inicia sesión</a>
    </p>
  </form>
</div>

<style>
  .auth-page {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 80vh;
    padding: 1rem;
  }
  .auth-form {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    padding: 2rem;
    border-radius: var(--radius-lg);
    width: 100%;
    max-width: 400px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .auth-form h1 {
    font-size: 1.5rem;
    text-align: center;
    margin-bottom: 0.5rem;
    color: var(--color-primary);
  }
  .auth-link {
    text-align: center;
    font-size: 0.9rem;
    color: var(--color-text-muted);
  }
</style>
