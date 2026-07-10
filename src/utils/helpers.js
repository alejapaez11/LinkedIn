/**
 * Utility helpers for linkedinTandemMatch
 */

export function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export function getTimeString() {
  const now = new Date();
  return now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
}

export function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
