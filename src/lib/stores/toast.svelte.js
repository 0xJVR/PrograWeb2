let toasts = $state([]);
let nextId = 0;

function addToast(message, type, timeout = 4000) {
  const id = nextId++;
  toasts.push({ id, message, type });
  setTimeout(() => removeToast(id), timeout);
}

function removeToast(id) {
  toasts = toasts.filter(t => t.id !== id);
}

function showSuccess(message) {
  addToast(message, 'success');
}

function showError(message) {
  addToast(message, 'error', 5000);
}

function showWarning(message) {
  addToast(message, 'warning');
}

export function getToast() {
  return {
    get toasts() { return toasts; },
    showSuccess,
    showError,
    showWarning,
    removeToast
  };
}
