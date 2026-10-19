/**
 * Internationalisation for the Model Lab UI chrome.
 *
 * Bench *content* (formulas, predict questions, "where it breaks" text, etc.)
 * is authored in English inside each bench's static info object and is NOT
 * translated here — that requires per-bench human translation work.
 *
 * Supported languages: en, de, fr, es, nl
 *
 * Usage:
 *   import { t, tf, getLanguage, setLanguage, applyStaticTranslations } from './i18n.js';
 *   t('controls')           → 'Controls' / 'Steuerung' / …
 *   tf('yourRating', {n:4}) → 'Your rating: 4 ★ …'
 *   setLanguage('de')       → saves to localStorage, reloads page
 */

const STRINGS = {
  // ── English ────────────────────────────────────────────────────────────────
  en: {
    siteLede:
      'Live models you can push until they break. Every simulation follows the same loop: commit to a prediction, run it, find where the model fails, then explain what you saw in one sentence.',
    studyLoop:      ['Predict', 'Run', 'Break it', 'Explain'],
    studyLoopLabel: 'Study loop',
    searchPlaceholder: 'Search simulations\u2026',
    searchLabel:    'Search simulations',
    subjectsLabel:  'Subjects',
    simsLabel:      'Simulations',
    loading:        'Loading\u2026',
    levelIntro:      'Intro',
    levelUniversity: 'University',
    levelGraduate:   'Graduate',
    themeLabel:  'Theme',
    themeSystem: 'system',
    themeLight:  'light',
    themeDark:   'dark',
    langLabel:   'Language',
    controls:       'Controls',
    formula:        'Formula',
    predictFirst:   'Predict first',
    whereItBreaks:  'Where it breaks',
    relatedSims:    'Related simulations',
    deriveIt:       'Derive it',
    researchIt:     'Research it',
    yourExplanation: 'Your one-line explanation',
    notePlaceholder: 'In one sentence: what happened, and why?',
    savedBrowser:   'Saved in this browser only.',
    rateThis:       'Rate this simulation',
    clickToRate:    'Click a star to rate',
    yourRating:     'Your rating: {n} \u2605 \u00b7 Saved in this browser only.',
    ratingLabels:   ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'],
    footerHtml:
      'Open source. Every simulation lives in its own folder under <code>js/benches</code>, split into a model (the science), a view (the drawing) and a bench (the controls).',
  },

  // ── German ─────────────────────────────────────────────────────────────────
  de: {
    siteLede:
      'Lebendige Modelle, die du bis an ihre Grenzen treiben kannst. Jede Simulation folgt demselben Schema: Mache eine Vorhersage, f\u00fchre sie aus, finde heraus, wo das Modell versagt, und erkl\u00e4re in einem Satz, was du gesehen hast.',
    studyLoop:      ['Vorhersagen', 'Starten', 'Brechen', 'Erkl\u00e4ren'],
    studyLoopLabel: 'Lernschleife',
    searchPlaceholder: 'Simulationen suchen\u2026',
    searchLabel:    'Simulationen suchen',
    subjectsLabel:  'Fachgebiete',
    simsLabel:      'Simulationen',
    loading:        'Laden\u2026',
    levelIntro:      'Einf\u00fchrung',
    levelUniversity: 'Universit\u00e4t',
    levelGraduate:   'Fortgeschritten',
    themeLabel:  'Design',
    themeSystem: 'System',
    themeLight:  'Hell',
    themeDark:   'Dunkel',
    langLabel:   'Sprache',
    controls:       'Steuerung',
    formula:        'Formel',
    predictFirst:   'Erst vorhersagen',
    whereItBreaks:  'Wo es versagt',
    relatedSims:    'Verwandte Simulationen',
    deriveIt:       'Herleitung',
    researchIt:     'Literatur',
    yourExplanation: 'Deine Einzeiler-Erkl\u00e4rung',
    notePlaceholder: 'In einem Satz: Was ist passiert, und warum?',
    savedBrowser:   'Nur in diesem Browser gespeichert.',
    rateThis:       'Diese Simulation bewerten',
    clickToRate:    'Klicke auf einen Stern zum Bewerten',
    yourRating:     'Deine Bewertung: {n} \u2605 \u00b7 Nur in diesem Browser gespeichert.',
    ratingLabels:   ['', 'Schlecht', 'Ausreichend', 'Gut', 'Sehr gut', 'Ausgezeichnet'],
    footerHtml:
      'Open Source. Jede Simulation liegt in einem eigenen Ordner unter <code>js/benches</code>, aufgeteilt in ein Modell (die Wissenschaft), eine Ansicht (die Grafik) und eine Bench (die Steuerung).',
  },

  // ── French ─────────────────────────────────────────────────────────────────
  fr: {
    siteLede:
      'Des mod\u00e8les vivants que vous pouvez pousser jusqu\u2019\u00e0 leurs limites. Chaque simulation suit la m\u00eame boucle\u00a0: formulez une pr\u00e9diction, ex\u00e9cutez-la, trouvez o\u00f9 le mod\u00e8le \u00e9choue, puis expliquez en une phrase ce que vous avez vu.',
    studyLoop:      ['Pr\u00e9dire', 'Lancer', 'Forcer', 'Expliquer'],
    studyLoopLabel: 'Boucle d\u2019apprentissage',
    searchPlaceholder: 'Rechercher des simulations\u2026',
    searchLabel:    'Rechercher des simulations',
    subjectsLabel:  'Mati\u00e8res',
    simsLabel:      'Simulations',
    loading:        'Chargement\u2026',
    levelIntro:      'Intro',
    levelUniversity: 'Universitaire',
    levelGraduate:   'Avanc\u00e9',
    themeLabel:  'Th\u00e8me',
    themeSystem: 'syst\u00e8me',
    themeLight:  'clair',
    themeDark:   'sombre',
    langLabel:   'Langue',
    controls:       'Contr\u00f4les',
    formula:        'Formule',
    predictFirst:   'Pr\u00e9dire d\u2019abord',
    whereItBreaks:  'O\u00f9 \u00e7a casse',
    relatedSims:    'Simulations associ\u00e9es',
    deriveIt:       'D\u00e9monstration',
    researchIt:     'Sources',
    yourExplanation: 'Votre explication en une phrase',
    notePlaceholder: 'En une phrase\u00a0: que s\u2019est-il pass\u00e9, et pourquoi\u00a0?',
    savedBrowser:   'Enregistr\u00e9 dans ce navigateur uniquement.',
    rateThis:       '\u00c9valuer cette simulation',
    clickToRate:    'Cliquez sur une \u00e9toile pour \u00e9valuer',
    yourRating:     'Votre note\u00a0: {n} \u2605 \u00b7 Enregistr\u00e9 dans ce navigateur uniquement.',
    ratingLabels:   ['', 'Mauvais', 'Passable', 'Bien', 'Tr\u00e8s bien', 'Excellent'],
    footerHtml:
      'Open source. Chaque simulation se trouve dans son propre dossier sous <code>js/benches</code>, divis\u00e9 en un mod\u00e8le (la science), une vue (le dessin) et un banc (les contr\u00f4les).',
  },

  // ── Spanish ────────────────────────────────────────────────────────────────
  es: {
    siteLede:
      'Modelos interactivos que puedes llevar hasta sus l\u00edmites. Cada simulaci\u00f3n sigue el mismo ciclo: haz una predicci\u00f3n, ej\u00e9cutala, descubre d\u00f3nde falla el modelo y explica en una frase lo que observaste.',
    studyLoop:      ['Predecir', 'Ejecutar', 'Forzar', 'Explicar'],
    studyLoopLabel: 'Ciclo de estudio',
    searchPlaceholder: 'Buscar simulaciones\u2026',
    searchLabel:    'Buscar simulaciones',
    subjectsLabel:  'Materias',
    simsLabel:      'Simulaciones',
    loading:        'Cargando\u2026',
    levelIntro:      'Introducci\u00f3n',
    levelUniversity: 'Universidad',
    levelGraduate:   'Avanzado',
    themeLabel:  'Tema',
    themeSystem: 'sistema',
    themeLight:  'claro',
    themeDark:   'oscuro',
    langLabel:   'Idioma',
    controls:       'Controles',
    formula:        'F\u00f3rmula',
    predictFirst:   'Predice primero',
    whereItBreaks:  'D\u00f3nde falla',
    relatedSims:    'Simulaciones relacionadas',
    deriveIt:       'Derivaci\u00f3n',
    researchIt:     'Referencias',
    yourExplanation: 'Tu explicaci\u00f3n en una frase',
    notePlaceholder: 'En una frase: \u00bfqu\u00e9 ocurri\u00f3 y por qu\u00e9?',
    savedBrowser:   'Guardado solo en este navegador.',
    rateThis:       'Calificar esta simulaci\u00f3n',
    clickToRate:    'Haz clic en una estrella para calificar',
    yourRating:     'Tu calificaci\u00f3n: {n} \u2605 \u00b7 Guardado solo en este navegador.',
    ratingLabels:   ['', 'Pobre', 'Regular', 'Bueno', 'Muy bueno', 'Excelente'],
    footerHtml:
      'C\u00f3digo abierto. Cada simulaci\u00f3n vive en su propia carpeta bajo <code>js/benches</code>, dividida en un modelo (la ciencia), una vista (el dibujo) y una bench (los controles).',
  },

  // ── Dutch ──────────────────────────────────────────────────────────────────
  nl: {
    siteLede:
      'Levende modellen die je kunt uitdagen tot ze falen. Elke simulatie volgt dezelfde cyclus: doe een voorspelling, voer hem uit, ontdek waar het model faalt en leg in \u00e9\u00e9n zin uit wat je hebt gezien.',
    studyLoop:      ['Voorspellen', 'Starten', 'Breken', 'Uitleggen'],
    studyLoopLabel: 'Leercyclus',
    searchPlaceholder: 'Simulaties zoeken\u2026',
    searchLabel:    'Simulaties zoeken',
    subjectsLabel:  'Vakgebieden',
    simsLabel:      'Simulaties',
    loading:        'Laden\u2026',
    levelIntro:      'Introductie',
    levelUniversity: 'Universiteit',
    levelGraduate:   'Gevorderd',
    themeLabel:  'Thema',
    themeSystem: 'systeem',
    themeLight:  'licht',
    themeDark:   'donker',
    langLabel:   'Taal',
    controls:       'Besturing',
    formula:        'Formule',
    predictFirst:   'Eerst voorspellen',
    whereItBreaks:  'Waar het faalt',
    relatedSims:    'Gerelateerde simulaties',
    deriveIt:       'Afleiding',
    researchIt:     'Literatuur',
    yourExplanation: 'Jouw uitleg in \u00e9\u00e9n zin',
    notePlaceholder: 'In \u00e9\u00e9n zin: wat gebeurde er en waarom?',
    savedBrowser:   'Alleen opgeslagen in deze browser.',
    rateThis:       'Beoordeel deze simulatie',
    clickToRate:    'Klik op een ster om te beoordelen',
    yourRating:     'Jouw beoordeling: {n} \u2605 \u00b7 Alleen opgeslagen in deze browser.',
    ratingLabels:   ['', 'Slecht', 'Matig', 'Goed', 'Heel goed', 'Uitstekend'],
    footerHtml:
      'Open source. Elke simulatie staat in een eigen map onder <code>js/benches</code>, opgesplitst in een model (de wetenschap), een weergave (de tekening) en een bench (de besturing).',
  },
};

export const SUPPORTED_LANGS = ['en', 'de', 'fr', 'es', 'nl'];

const STORAGE_KEY = 'model-lab:lang';

/** Returns the active language code (falls back to browser hint, then 'en'). */
export function getLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (SUPPORTED_LANGS.includes(saved)) return saved;
  const browser = (navigator.language || '').slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(browser) ? browser : 'en';
}

/**
 * Persist a new language and reload so every component re-renders cleanly.
 * @param {string} lang  one of SUPPORTED_LANGS
 */
export function setLanguage(lang) {
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
  location.reload();
}

function _strings() {
  return STRINGS[getLanguage()] ?? STRINGS.en;
}

/**
 * Return the translated string for key, falling back to English, then the key itself.
 * If the value is an array (e.g. 'ratingLabels', 'studyLoop'), the whole array is returned.
 * @param {string} key
 * @returns {string|string[]}
 */
export function t(key) {
  return _strings()[key] ?? STRINGS.en[key] ?? key;
}

/**
 * Like t(), but replaces {placeholder} tokens in the string.
 * @param {string} key
 * @param {Record<string, string|number>} values
 * @returns {string}
 */
export function tf(key, values = {}) {
  let s = String(t(key));
  for (const [k, v] of Object.entries(values)) {
    s = s.replaceAll(`{${k}}`, String(v));
  }
  return s;
}

/**
 * Update all static text nodes in index.html to the active language.
 * Call once from main.js after the DOM is ready.
 */
export function applyStaticTranslations() {
  document.documentElement.lang = getLanguage();

  // Header lede
  const lede = document.querySelector('.lede');
  if (lede) lede.textContent = t('siteLede');

  // Study-loop pills — preserve the <b>N</b> number, replace the text node
  const loopLabels = t('studyLoop');
  document.querySelectorAll('.loop span').forEach((span, i) => {
    const label = loopLabels[i];
    if (!label) return;
    const b = span.querySelector('b');
    span.replaceChildren();
    if (b) span.append(b);
    span.append(document.createTextNode(label));
  });
  document.querySelector('.loop')?.setAttribute('aria-label', t('studyLoopLabel'));

  // Search
  const search = document.getElementById('search');
  if (search) {
    search.placeholder = t('searchPlaceholder');
    search.setAttribute('aria-label', t('searchLabel'));
  }
  document.getElementById('search-results')?.setAttribute('aria-label', t('searchLabel'));

  // Subject / bench nav aria-labels
  document.getElementById('subject-nav')?.setAttribute('aria-label', t('subjectsLabel'));
  document.getElementById('bench-nav')?.setAttribute('aria-label', t('simsLabel'));

  // Footer
  const footer = document.querySelector('.site-footer');
  if (footer) footer.innerHTML = t('footerHtml');
}
