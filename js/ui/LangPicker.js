import { getLanguage, setLanguage, SUPPORTED_LANGS, t } from '../i18n.js';

const LANG_META = {
  en: { flag: '\uD83C\uDDEC\uD83C\uDDE7', label: 'EN' }, // 🇬🇧
  de: { flag: '\uD83C\uDDE9\uD83C\uDDEA', label: 'DE' }, // 🇩🇪
  fr: { flag: '\uD83C\uDDEB\uD83C\uDDF7', label: 'FR' }, // 🇫🇷
  es: { flag: '\uD83C\uDDEA\uD83C\uDDF8', label: 'ES' }, // 🇪🇸
  nl: { flag: '\uD83C\uDDF3\uD83C\uDDF1', label: 'NL' }, // 🇳🇱
};

/**
 * Flag-pill language picker.
 * Wraps an existing container element already in the DOM.
 */
export class LangPicker {
  /** @param {HTMLElement} container */
  constructor(container) {
    const active = getLanguage();
    container.setAttribute('aria-label', t('langLabel'));

    for (const code of SUPPORTED_LANGS) {
      const { flag, label } = LANG_META[code];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-btn';
      btn.setAttribute('aria-pressed', String(code === active));
      btn.setAttribute('lang', code);
      btn.setAttribute('title', `${flag} ${label}`);
      btn.innerHTML = `<span class="lang-flag" aria-hidden="true">${flag}</span><span class="lang-code">${label}</span>`;
      btn.addEventListener('click', () => setLanguage(code));
      container.append(btn);
    }

    this.element = container;
  }
}
