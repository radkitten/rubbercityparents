import type { Lang } from '../i18n';

// Deadlines shown on the homepage. date: 'YYYY-MM-DD'. Past items drop off automatically at build time.
// Dated entries also go into the phone calendar feed (/deadlines.ics).
export interface Deadline {
  id: string;
  date: string;
  time?: string; // 24h HH:MM, Akron time
  label: Record<Lang, string>;
  url?: string;
}

export const DEADLINES: Deadline[] = [
  {
    id: 'open-enrollment-2027-28',
    date: '2026-12-15',
    time: '16:30',
    url: '/enrollment/#open-enrollment',
    label: {
      en: 'Open enrollment for 2027-28 closes at 4:30 p.m.',
      ne: '2027-28 को खुला भर्ना बेलुका 4:30 बजे बन्द हुन्छ',
      es: 'Cierra la inscripción abierta para 2027-28 a las 4:30 p.m.',
    },
  },
  {
    id: 'board-2026-12-21',
    date: '2026-12-21',
    time: '17:30',
    url: '/school-board/',
    label: {
      en: 'Board of Education meeting, 5:30 p.m., 10 N. Main St.',
      ne: 'शिक्षा बोर्डको बैठक, बेलुका 5:30 बजे, 10 N. Main St.',
      es: 'Reunión de la Junta de Educación, 5:30 p.m., 10 N. Main St.',
    },
  },
  {
    id: 'winter-break-starts',
    date: '2026-12-21',
    url: '/calendar/',
    label: {
      en: 'Winter break starts. No school through Jan. 1',
      ne: 'जाडो बिदा सुरु। जनवरी 1 सम्म स्कुल बन्द',
      es: 'Empiezan las vacaciones de invierno. Sin clases hasta el 1 de enero',
    },
  },
  {
    id: 'board-2027-01-11',
    date: '2027-01-11',
    time: '17:30',
    url: '/school-board/',
    label: {
      en: 'Board of Education meeting, 5:30 p.m., 10 N. Main St.',
      ne: 'शिक्षा बोर्डको बैठक, बेलुका 5:30 बजे, 10 N. Main St.',
      es: 'Reunión de la Junta de Educación, 5:30 p.m., 10 N. Main St.',
    },
  },
  {
    id: 'board-2027-01-25',
    date: '2027-01-25',
    time: '17:30',
    url: '/school-board/',
    label: {
      en: 'Board of Education meeting, 5:30 p.m., 10 N. Main St.',
      ne: 'शिक्षा बोर्डको बैठक, बेलुका 5:30 बजे, 10 N. Main St.',
      es: 'Reunión de la Junta de Educación, 5:30 p.m., 10 N. Main St.',
    },
  },
  {
    id: 'specialty-results',
    date: '2027-02-06',
    url: '/enrollment/#open-enrollment',
    label: {
      en: 'Specialty school placement emails go out',
      ne: 'विशेष स्कुल भर्नाको नतिजा इमेलमा आउँछ',
      es: 'Se envían por correo los resultados de escuelas especializadas',
    },
  },
];

const LOCALE = { en: 'en-US', ne: 'ne-NP', es: 'es-US' } as const;

export function formatDate(date: string, lang: Lang, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(LOCALE[lang], opts);
}

export function formatRange(start: string, end: string | undefined, lang: Lang) {
  const o: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
  return end ? `${formatDate(start, lang, o)} – ${formatDate(end, lang, o)}` : formatDate(start, lang, o);
}

/** Deadlines from today on (build date, Akron time). */
export function upcoming() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  return DEADLINES.filter((d) => d.date >= today);
}
