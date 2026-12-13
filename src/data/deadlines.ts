import type { Lang } from '../i18n';

// One entry per deadline. date: 'YYYY-MM-DD' or null while unconfirmed.
// Only dated entries go into the phone calendar feed (/deadlines.ics).
export interface Deadline {
  id: string;
  date: string | null;
  label: Record<Lang, string>;
  url?: string;
}

export const DEADLINES: Deadline[] = [
  {
    id: 'board-meeting',
    date: null,
    label: {
      en: 'School board meeting · public comment',
      ne: 'स्कुल बोर्ड बैठक · सार्वजनिक टिप्पणी',
      es: 'Reunión de la junta escolar · comentarios del público',
    },
  },
  {
    id: 'kindergarten-registration',
    date: null,
    label: {
      en: 'Kindergarten registration opens',
      ne: 'किन्डरगार्टन भर्ना खुल्छ',
      es: 'Abren las inscripciones de kínder',
    },
  },
  {
    id: 'prek-applications',
    date: null,
    label: {
      en: 'Pre-K applications due',
      ne: 'प्रि-के आवेदनको अन्तिम मिति',
      es: 'Fecha límite para solicitudes de pre-K',
    },
  },
  {
    id: 'specialty-applications',
    date: null,
    label: {
      en: 'Specialty school applications close',
      ne: 'विशेष स्कुलका आवेदन बन्द हुन्छन्',
      es: 'Cierran las solicitudes para escuelas especializadas',
    },
  },
];

export function formatDate(date: string, lang: Lang) {
  const locale = { en: 'en-US', ne: 'ne-NP', es: 'es-US' }[lang];
  return new Date(`${date}T12:00:00`).toLocaleDateString(locale, { month: 'short', day: 'numeric' });
}
