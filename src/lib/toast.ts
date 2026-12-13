export type ToastTone = 'default' | 'success' | 'warning' | 'danger';

let activeTimeout: number | undefined;

export function showToast(message: string, tone: ToastTone = 'default'): void {
  const el = document.getElementById('site-toast');
  if (!el) return;

  el.textContent = message;
  el.dataset.tone = tone;
  el.classList.remove('hidden');

  if (activeTimeout !== undefined) {
    window.clearTimeout(activeTimeout);
  }

  activeTimeout = window.setTimeout(() => {
    el.classList.add('hidden');
  }, 3200);
}
