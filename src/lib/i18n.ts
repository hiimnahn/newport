export type Lang = 'en' | 'vi';

const STORAGE_KEY = 'imnahn_lang';

export function getSavedLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export function applyLanguage(lang: Lang): void {
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll<HTMLElement>('[data-i18n-en]').forEach((el) => {
    const text = lang === 'vi' ? el.dataset.i18nVi : el.dataset.i18nEn;
    if (text !== undefined) {
      el.textContent = text;
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-placeholder-en]').forEach((el) => {
    const placeholder = lang === 'vi' ? el.dataset.placeholderVi : el.dataset.placeholderEn;
    if (placeholder !== undefined) {
      el.placeholder = placeholder;
    }
  });

  document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((btn) => {
    btn.textContent = lang === 'en' ? 'VI' : 'EN';
    btn.setAttribute(
      'aria-label',
      lang === 'en' ? 'Switch language to Vietnamese' : 'Switch language to English'
    );
  });

  window.dispatchEvent(new CustomEvent('site:langchange', { detail: { lang } }));
}

export function initLanguageSwitcher(): void {
  const initial = getSavedLang();
  applyLanguage(initial);

  document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('lang') === 'vi' ? 'vi' : 'en';
      const next: Lang = current === 'en' ? 'vi' : 'en';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      applyLanguage(next);
    });
  });
}
