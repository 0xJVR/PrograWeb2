export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateLogin(data) {
  const errors = {};
  if (!data.email?.trim()) errors.email = 'El email es obligatorio';
  else if (!isValidEmail(data.email)) errors.email = 'Email no válido';
  if (!data.password) errors.password = 'La contraseña es obligatoria';
  return errors;
}

export function validateRegister(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'El nombre es obligatorio';
  if (!data.email?.trim()) errors.email = 'El email es obligatorio';
  else if (!isValidEmail(data.email)) errors.email = 'Email no válido';
  if (!data.password) errors.password = 'La contraseña es obligatoria';
  else if (data.password.length < 6) errors.password = 'Mínimo 6 caracteres';
  if (data.password !== data.confirmPassword) errors.confirmPassword = 'Las contraseñas no coinciden';
  return errors;
}

export function validateProduct(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'El nombre es obligatorio';
  if (data.price === '' || data.price === null || data.price === undefined) errors.price = 'El precio es obligatorio';
  else if (Number(data.price) < 0) errors.price = 'El precio debe ser mayor o igual a 0';
  if (!data.description?.trim()) errors.description = 'La descripción es obligatoria';
  return errors;
}

export function validateChangePassword(data) {
  const errors = {};
  if (!data.currentPassword) errors.currentPassword = 'Ingresa tu contraseña actual';
  if (!data.newPassword) errors.newPassword = 'Ingresa la nueva contraseña';
  else if (data.newPassword.length < 6) errors.newPassword = 'Mínimo 6 caracteres';
  if (data.newPassword !== data.confirmPassword) errors.confirmPassword = 'Las contraseñas no coinciden';
  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
