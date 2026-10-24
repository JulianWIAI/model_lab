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
    buildIt:        'Build it',
    originalSources: 'Original sources',
    subjectNames: {
      physics:      'Physics',
      chemistry:    'Chemistry',
      biology:      'Biology',
      neuroscience: 'Neuroscience',
      math:         'Math',
      economics:    'Economics',
      psychology:   'Psychology',
    },
    fieldNames: {
      quantum:              'Quantum mechanics',
      mechanics:            'Mechanics',
      relativity:           'Relativity',
      'particle-physics':   'Particle physics',
      electromagnetism:     'Electromagnetism',
      waves:                'Waves & Optics',
      thermodynamics:       'Thermodynamics',
      'statistical-mechanics': 'Statistical Mechanics',
      nuclear:              'Nuclear chemistry',
      'acids-bases':        'Acids & bases',
      atomic:               'Atomic structure',
      equilibrium:          'Equilibrium',
      kinetics:             'Kinetics',
      electrochemistry:     'Electrochemistry',
      bonding:              'Bonding',
      surface:              'Surface Chemistry',
      molecular:            'Molecular biology',
      biochemistry:         'Biochemistry',
      ecology:              'Ecology',
      genetics:             'Genetics',
      evolution:            'Evolution',
      pharmacology:         'Pharmacology',
      synaptic:             'Synaptic Physiology',
      electrophysiology:    'Electrophysiology',
      networks:             'Networks & coding',
      'linear-algebra':     'Linear Algebra',
      dynamics:             'Dynamical Systems',
      probability:          'Probability & Statistics',
      analysis:             'Analysis',
      'graph-theory':       'Graph Theory',
      macroeconomics:       'Growth & Macroeconomics',
      markets:              'Markets',
      finance:              'Finance',
      'game-theory':        'Game Theory',
      'social-choice':      'Social Choice',
      taxation:             'Public economics',
      distribution:         'Income & inequality',
      psychophysics:        'Perception & Psychophysics',
      'decision-making':    'Decision making',
      learning:             'Learning & Decision',
    },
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
    buildIt:        'Baue es',
    originalSources: 'Originalquellen',
    subjectNames: {
      physics:      'Physik',
      chemistry:    'Chemie',
      biology:      'Biologie',
      neuroscience: 'Neurowissenschaften',
      math:         'Mathematik',
      economics:    'Wirtschaft',
      psychology:   'Psychologie',
    },
    fieldNames: {
      quantum:              'Quantenmechanik',
      mechanics:            'Mechanik',
      relativity:           'Relativit\u00e4t',
      'particle-physics':   'Teilchenphysik',
      electromagnetism:     'Elektromagnetismus',
      waves:                'Wellen & Optik',
      thermodynamics:       'Thermodynamik',
      'statistical-mechanics': 'Statistische Mechanik',
      nuclear:              'Kernchemie',
      'acids-bases':        'S\u00e4uren & Basen',
      atomic:               'Atomstruktur',
      equilibrium:          'Gleichgewicht',
      kinetics:             'Kinetik',
      electrochemistry:     'Elektrochemie',
      bonding:              'Bindung',
      surface:              'Oberfl\u00e4chenchemie',
      molecular:            'Molekularbiologie',
      biochemistry:         'Biochemie',
      ecology:              '\u00d6kologie',
      genetics:             'Genetik',
      evolution:            'Evolution',
      pharmacology:         'Pharmakologie',
      synaptic:             'Synaptische Physiologie',
      electrophysiology:    'Elektrophysiologie',
      networks:             'Netzwerke & Kodierung',
      'linear-algebra':     'Lineare Algebra',
      dynamics:             'Dynamische Systeme',
      probability:          'Wahrscheinlichkeit & Statistik',
      analysis:             'Analysis',
      'graph-theory':       'Graphentheorie',
      macroeconomics:       'Wachstum & Makro\u00f6konomie',
      markets:              'M\u00e4rkte',
      finance:              'Finanzen',
      'game-theory':        'Spieltheorie',
      'social-choice':      'Soziale Wahl',
      taxation:             '\u00d6ffentliche Wirtschaft',
      distribution:         'Einkommen & Ungleichheit',
      psychophysics:        'Wahrnehmung & Psychophysik',
      'decision-making':    'Entscheidungsfindung',
      learning:             'Lernen & Entscheidung',
    },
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
    buildIt:        'Construisez-le',
    originalSources: 'Sources originales',
    subjectNames: {
      physics:      'Physique',
      chemistry:    'Chimie',
      biology:      'Biologie',
      neuroscience: 'Neurosciences',
      math:         'Math\u00e9matiques',
      economics:    '\u00c9conomie',
      psychology:   'Psychologie',
    },
    fieldNames: {
      quantum:              'M\u00e9canique quantique',
      mechanics:            'M\u00e9canique',
      relativity:           'Relativit\u00e9',
      'particle-physics':   'Physique des particules',
      electromagnetism:     '\u00c9lectromagn\u00e9tisme',
      waves:                'Ondes & Optique',
      thermodynamics:       'Thermodynamique',
      'statistical-mechanics': 'M\u00e9canique statistique',
      nuclear:              'Chimie nucl\u00e9aire',
      'acids-bases':        'Acides & bases',
      atomic:               'Structure atomique',
      equilibrium:          '\u00c9quilibre',
      kinetics:             'Cin\u00e9tique',
      electrochemistry:     '\u00c9lectrochimie',
      bonding:              'Liaison chimique',
      surface:              'Chimie des surfaces',
      molecular:            'Biologie mol\u00e9culaire',
      biochemistry:         'Biochimie',
      ecology:              '\u00c9cologie',
      genetics:             'G\u00e9n\u00e9tique',
      evolution:            '\u00c9volution',
      pharmacology:         'Pharmacologie',
      synaptic:             'Physiologie synaptique',
      electrophysiology:    '\u00c9lectrophysiologie',
      networks:             'R\u00e9seaux & codage',
      'linear-algebra':     'Alg\u00e8bre lin\u00e9aire',
      dynamics:             'Syst\u00e8mes dynamiques',
      probability:          'Probabilit\u00e9s & statistiques',
      analysis:             'Analyse',
      'graph-theory':       'Th\u00e9orie des graphes',
      macroeconomics:       'Croissance & macro\u00e9conomie',
      markets:              'March\u00e9s',
      finance:              'Finance',
      'game-theory':        'Th\u00e9orie des jeux',
      'social-choice':      'Choix social',
      taxation:             '\u00c9conomie publique',
      distribution:         'Revenus & in\u00e9galit\u00e9s',
      psychophysics:        'Perception & psychophysique',
      'decision-making':    'Prise de d\u00e9cision',
      learning:             'Apprentissage & d\u00e9cision',
    },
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
    buildIt:        'Constr\u00fayelo',
    originalSources: 'Fuentes originales',
    subjectNames: {
      physics:      'F\u00edsica',
      chemistry:    'Qu\u00edmica',
      biology:      'Biolog\u00eda',
      neuroscience: 'Neurociencia',
      math:         'Matem\u00e1ticas',
      economics:    'Econom\u00eda',
      psychology:   'Psicolog\u00eda',
    },
    fieldNames: {
      quantum:              'Mec\u00e1nica cu\u00e1ntica',
      mechanics:            'Mec\u00e1nica',
      relativity:           'Relatividad',
      'particle-physics':   'F\u00edsica de part\u00edculas',
      electromagnetism:     'Electromagnetismo',
      waves:                'Ondas y \u00f3ptica',
      thermodynamics:       'Termodin\u00e1mica',
      'statistical-mechanics': 'Mec\u00e1nica estad\u00edstica',
      nuclear:              'Qu\u00edmica nuclear',
      'acids-bases':        '\u00c1cidos y bases',
      atomic:               'Estructura at\u00f3mica',
      equilibrium:          'Equilibrio',
      kinetics:             'Cin\u00e9tica',
      electrochemistry:     'Electroqu\u00edmica',
      bonding:              'Enlace qu\u00edmico',
      surface:              'Qu\u00edmica de superficies',
      molecular:            'Biolog\u00eda molecular',
      biochemistry:         'Bioqu\u00edmica',
      ecology:              'Ecolog\u00eda',
      genetics:             'Gen\u00e9tica',
      evolution:            'Evoluci\u00f3n',
      pharmacology:         'Farmacolog\u00eda',
      synaptic:             'Fisiolog\u00eda sin\u00e1ptica',
      electrophysiology:    'Electrofisiolog\u00eda',
      networks:             'Redes y codificaci\u00f3n',
      'linear-algebra':     '\u00c1lgebra lineal',
      dynamics:             'Sistemas din\u00e1micos',
      probability:          'Probabilidad y estad\u00edstica',
      analysis:             'An\u00e1lisis',
      'graph-theory':       'Teor\u00eda de grafos',
      macroeconomics:       'Crecimiento y macroeconom\u00eda',
      markets:              'Mercados',
      finance:              'Finanzas',
      'game-theory':        'Teor\u00eda de juegos',
      'social-choice':      'Elecci\u00f3n social',
      taxation:             'Econom\u00eda p\u00fablica',
      distribution:         'Ingresos y desigualdad',
      psychophysics:        'Percepci\u00f3n y psicof\u00edsica',
      'decision-making':    'Toma de decisiones',
      learning:             'Aprendizaje y decisi\u00f3n',
    },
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
    buildIt:        'Bouw het',
    originalSources: 'Originele bronnen',
    subjectNames: {
      physics:      'Natuurkunde',
      chemistry:    'Scheikunde',
      biology:      'Biologie',
      neuroscience: 'Neurowetenschap',
      math:         'Wiskunde',
      economics:    'Economie',
      psychology:   'Psychologie',
    },
    fieldNames: {
      quantum:              'Kwantummechanica',
      mechanics:            'Mechanica',
      relativity:           'Relativiteitstheorie',
      'particle-physics':   'Deeltjesfysica',
      electromagnetism:     'Elektromagnetisme',
      waves:                'Golven & Optica',
      thermodynamics:       'Thermodynamica',
      'statistical-mechanics': 'Statistische mechanica',
      nuclear:              'Kernchemie',
      'acids-bases':        'Zuren & basen',
      atomic:               'Atomaire structuur',
      equilibrium:          'Evenwicht',
      kinetics:             'Kinetica',
      electrochemistry:     'Elektrochemie',
      bonding:              'Binding',
      surface:              'Oppervlaktechemie',
      molecular:            'Moleculaire biologie',
      biochemistry:         'Biochemie',
      ecology:              'Ecologie',
      genetics:             'Genetica',
      evolution:            'Evolutie',
      pharmacology:         'Farmacologie',
      synaptic:             'Synaptische fysiologie',
      electrophysiology:    'Elektrofysiologie',
      networks:             'Netwerken & codering',
      'linear-algebra':     'Lineaire algebra',
      dynamics:             'Dynamische systemen',
      probability:          'Kansrekening & statistiek',
      analysis:             'Analyse',
      'graph-theory':       'Grafentheorie',
      macroeconomics:       'Groei & macro-economie',
      markets:              'Markten',
      finance:              'Financi\u00ebn',
      'game-theory':        'Speltheorie',
      'social-choice':      'Sociale keuze',
      taxation:             'Publieke economie',
      distribution:         'Inkomen & ongelijkheid',
      psychophysics:        'Waarneming & psychofysica',
      'decision-making':    'Besluitvorming',
      learning:             'Leren & beslissen',
    },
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
 * Returns translated subject or field name by id, falling back to the provided English fallback.
 * @param {'subjectNames'|'fieldNames'} mapKey
 * @param {string} id  the catalog id
 * @param {string} fallback  English name from catalog
 * @returns {string}
 */
export function tNav(mapKey, id, fallback) {
  return (_strings()[mapKey]?.[id]) ?? (STRINGS.en[mapKey]?.[id]) ?? fallback;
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
