// Site-wide settings and UI strings for every language.
// To launch publicly, flip LAUNCHED to true: it removes the noindex tag and opens robots.txt.
// Google Analytics 4 measurement ID (G-XXXXXXXXXX). Leave empty to load no analytics.
export const GA_ID = 'G-JJ2ESHCDXW';
// Reader tip jar (Ko-fi, Buy Me a Coffee, Kit tip page...). Empty = the support box stays hidden.
export const SUPPORT_URL = '';

export const LAUNCHED = true;

export const SITE = {
  name: 'Rubber City Parents',
  contact: '/contact/',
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
    nav: { week: 'This week', deadlines: 'Deadlines', guides: 'Guides', calendar: 'School calendar', events: 'Things to do', free: 'Free stuff', families: 'Families', about: 'About', contact: 'Contact' },
    langNav: 'Language',
    mainNav: 'Main',
    money: 'How we make money',
    advertise: 'Sponsor us',
    footer: 'Made by parents in Akron. Pro-public school. Pro-everybody.',
    translationNote: '',
    translationCta: '',
    translationLink: '',
    tbd: 'TBD',
  },
  ne: {
    nav: { week: 'यो हप्ता', deadlines: 'म्याद', guides: 'गाइडहरू', calendar: 'स्कुल क्यालेन्डर', events: 'कार्यक्रमहरू', free: 'निःशुल्क कुराहरू', families: 'परिवारहरू', about: 'हाम्रो बारेमा', contact: 'सम्पर्क' },
    langNav: 'भाषा',
    mainNav: 'मुख्य',
    money: 'हामी कसरी पैसा कमाउँछौं',
    advertise: 'प्रायोजन',
    footer: 'एक्रनका अभिभावकहरूले बनाएको। सार्वजनिक स्कुलको पक्षमा। सबैको पक्षमा।',
    translationNote: 'यो पृष्ठ AI को सहयोगमा अनुवाद गरिएको हो, त्यसैले यसमा गल्ती हुन सक्छ।',
    translationCta: 'गल्ती भेट्नुभयो भने हामीलाई जानकारी दिनुहोस्, वा नेपाली पृष्ठहरू जाँच गर्न स्वयंसेवक बन्नुहोस्।',
    translationLink: 'सम्पर्क गर्नुहोस्',
    tbd: 'मिति तय हुन बाँकी',
  },
  es: {
    nav: { week: 'Esta semana', deadlines: 'Fechas límite', guides: 'Guías', calendar: 'Calendario escolar', events: 'Qué hacer', free: 'Cosas gratis', families: 'Familias', about: 'Nosotros', contact: 'Contacto' },
    langNav: 'Idioma',
    mainNav: 'Principal',
    money: 'Cómo ganamos dinero',
    advertise: 'Patrocinios',
    footer: 'Hecho por madres y padres de Akron. A favor de la escuela pública. A favor de todos.',
    translationNote: 'Esta página se tradujo con ayuda de IA, así que puede tener errores.',
    translationCta: 'Si encuentras uno, avísanos, o hazte voluntario para revisar las páginas en español.',
    translationLink: 'Contáctanos',
    tbd: 'Por confirmar',
  },
} as const;
