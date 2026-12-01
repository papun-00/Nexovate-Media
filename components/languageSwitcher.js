import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../data/i18n.js';

const LANG_STORAGE_KEY = 'nexovate_lang';

function getStoredLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (key && key in dict) {
      node.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.getAttribute('data-i18n-placeholder');
    if (key && key in dict) {
      node.setAttribute('placeholder', dict[key]);
    }
  });
}

/**
 * Renders an accessible EN / HI / OR language switcher into #langSwitcher.
 */
export function initLanguageSwitcher() {
  const container = document.getElementById('langSwitcher');
  if (!container) return;

  let activeLang = getStoredLanguage();

  const updateButtons = () => {
    container.querySelectorAll('button[data-lang]').forEach((btn) => {
      const active = btn.dataset.lang === activeLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  };

  SUPPORTED_LANGUAGES.forEach((lang) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-btn';
    btn.dataset.lang = lang.code;
    btn.textContent = lang.label;
    btn.setAttribute('aria-label', `Switch language to ${lang.name}`);

    btn.addEventListener('click', () => {
      activeLang = lang.code;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, activeLang);
      } catch {
        // Ignore storage errors
      }
      applyTranslations(activeLang);
      updateButtons();
    });

    container.appendChild(btn);
  });

  applyTranslations(activeLang);
  updateButtons();
}
