// Site-wide settings and UI strings for every language.
// To launch publicly, flip LAUNCHED to true: it removes the noindex tag and opens robots.txt.
export const LAUNCHED = false;

export const SITE = {
  name: 'Rubber City Parents',
  url: 'https://rubbercityparents.org',
  schoolsSite: 'https://rubbercityschools.org',
};

export const LANGS = ['en', 'ne', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_META: Record<Lang, { label: string; htmlLang: string; prefix: string }> = {
  en: { label: 'English', htmlLang: 'en', prefix: '' },
  ne: { label: 'नेपाली', htmlLang: 'ne', prefix: '/ne' },
  es: { label: 'Español', htmlLang: 'es', prefix: '/es' },
};

// Build a localized path. path is the English path, e.g. '/' or '/about/'.
export function localize(lang: Lang, path: string) {
  return `${LANG_META[lang].prefix}${path}`;
}

export const WELCOME = 'All families welcome here · सबै परिवारलाई यहाँ स्वागत छ · Todas las familias son bienvenidas';

export const UI = {
  en: {
    nav: { week: 'This week', deadlines: 'Deadlines', guides: 'Guides', free: 'Free stuff', families: 'Families', about: 'About' },
    langNav: 'Language',
    mainNav: 'Main',
    footer: 'Made by parents in North Hill, Akron. Pro-public school. Pro-everybody.',
    translationNote: '',
    tbd: 'TBD',
  },
  ne: {
    nav: { week: 'यो हप्ता', deadlines: 'म्याद', guides: 'गाइडहरू', free: 'निःशुल्क कुराहरू', families: 'परिवारहरू', about: 'हाम्रो बारेमा' },
    langNav: 'भाषा',
    mainNav: 'मुख्य',
    footer: 'एक्रनको नर्थ हिलका अभिभावकहरूले बनाएको। सार्वजनिक स्कुलको पक्षमा। सबैको पक्षमा।',
    translationNote: 'यो पृष्ठ AI को सहयोगमा अनुवाद गरिएको हो र समुदायका सदस्यहरूले समीक्षा गर्दैछन्।',
    tbd: 'मिति तय हुन बाँकी',
  },
  es: {
    nav: { week: 'Esta semana', deadlines: 'Fechas límite', guides: 'Guías', free: 'Cosas gratis', families: 'Familias', about: 'Nosotros' },
    langNav: 'Idioma',
    mainNav: 'Principal',
    footer: 'Hecho por madres y padres de North Hill, Akron. A favor de la escuela pública. A favor de todos.',
    translationNote: 'Esta página se tradujo con ayuda de IA y está siendo revisada por miembros de la comunidad.',
    tbd: 'Por confirmar',
  },
} as const;
