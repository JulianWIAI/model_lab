import { getLanguage, setLanguage, SUPPORTED_LANGS, t } from '../i18n.js';

const LANG_NAMES = { en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español', nl: 'Nederlands' };

/**
 * Language-picker <select>.
 * Wraps an existing <select> element already in the DOM.
 */
export class LangPicker {
  /** @param {HTMLSelectElement} select */
  constructor(select) {
    // Populate options
    for (const code of SUPPORTED_LANGS) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = LANG_NAMES[code];
      select.append(opt);
    }

    select.value = getLanguage();
    select.setAttribute('aria-label', t('langLabel'));
    select.addEventListener('change', () => setLanguage(select.value));
    this.element = select;
  }
}
