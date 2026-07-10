/**
 * Toast notification component
 */

let toastTimeout = null;

export function createToast() {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.id = 'toast';
  return toast;
}

export function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  if (toastTimeout) clearTimeout(toastTimeout);

  toast.textContent = message;
  toast.classList.add('show');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
