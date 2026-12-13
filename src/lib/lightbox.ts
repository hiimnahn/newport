export interface LightboxItem {
  src: string;
  caption: {
    en: string;
    vi: string;
  };
}

export function initLightbox(items: LightboxItem[]): void {
  const dialog = document.getElementById('site-lightbox');
  const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!dialog || !imgEl || !captionEl || !counterEl || items.length === 0) return;

  let currentIndex = 0;

  const getLang = () => (document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en');

  const render = () => {
    const item = items[currentIndex];
    if (!item) return;
    const caption = getLang() === 'vi' ? item.caption.vi : item.caption.en;
    imgEl.src = item.src;
    imgEl.alt = caption;
    captionEl.textContent = caption;
    counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
  };

  const open = (index: number) => {
    currentIndex = (index + items.length) % items.length;
    render();
    dialog.classList.remove('hidden');
    dialog.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const close = () => {
    dialog.classList.add('hidden');
    dialog.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const step = (delta: number) => {
    currentIndex = (currentIndex + delta + items.length) % items.length;
    render();
  };

  document.querySelectorAll<HTMLElement>('[data-lightbox-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.dataset.lightboxIndex ?? '0');
      open(Number.isNaN(idx) ? 0 : idx);
    });
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  window.addEventListener('site:langchange', () => {
    if (!dialog.classList.contains('hidden')) {
      render();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (dialog.classList.contains('hidden')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });
}
