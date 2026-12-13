import type { Lang } from '../i18n';

// APS 2026-27 calendar, from the board-approved calendar ("Option 2 - AMENDED").
// APS has not posted it on akronschools.com yet (only 2025-26 is linked there).
// off: true = no school for students. These feed /calendar/ and /deadlines.ics.
export interface CalDay {
  id: string;
  start: string; // YYYY-MM-DD
  end?: string; // inclusive
  off: boolean;
  label: Record<Lang, string>;
}

const PD = {
  en: 'No school for students (staff training day)',
  ne: 'विद्यार्थीका लागि बिदा (कर्मचारी तालिम दिवस)',
  es: 'No hay clases (día de capacitación del personal)',
};
const MP = {
  en: 'End of grading period',
  ne: 'ग्रेडिङ अवधिको अन्त्य',
  es: 'Fin del periodo de calificaciones',
};
const CONF = {
  en: 'Parent-teacher conferences (no school for students)',
  ne: 'अभिभावक-शिक्षक भेटघाट (विद्यार्थीका लागि बिदा)',
  es: 'Conferencias de padres y maestros (no hay clases)',
};

export const CALENDAR: CalDay[] = [
  { id: 'staff-start', start: '2026-08-24', end: '2026-08-26', off: true, label: PD },
  { id: 'first-day', start: '2026-08-27', off: false, label: { en: 'First day of school', ne: 'स्कुलको पहिलो दिन', es: 'Primer día de clases' } },
  { id: 'labor-day', start: '2026-09-07', off: true, label: { en: 'Labor Day (no school)', ne: 'श्रमिक दिवस (बिदा)', es: 'Día del Trabajo (no hay clases)' } },
  { id: 'pd-sep', start: '2026-09-25', off: true, label: PD },
  { id: 'mp1', start: '2026-10-30', off: false, label: MP },
  { id: 'pd-nov', start: '2026-11-03', off: true, label: PD },
  { id: 'conf-nov', start: '2026-11-25', off: true, label: CONF },
  { id: 'thanksgiving', start: '2026-11-26', end: '2026-11-27', off: true, label: { en: 'Thanksgiving break (no school)', ne: 'थ्याङ्क्सगिभिङ बिदा', es: 'Vacaciones de Acción de Gracias (no hay clases)' } },
  { id: 'winter-break', start: '2026-12-21', end: '2027-01-01', off: true, label: { en: 'Winter break (no school)', ne: 'जाडो बिदा', es: 'Vacaciones de invierno (no hay clases)' } },
  { id: 'mp2', start: '2027-01-14', off: false, label: MP },
  { id: 'records-day', start: '2027-01-15', off: true, label: { en: 'Records day (no school for students)', ne: 'रेकर्ड दिवस (विद्यार्थीका लागि बिदा)', es: 'Día de registros (no hay clases)' } },
  { id: 'mlk', start: '2027-01-18', off: true, label: { en: 'Martin Luther King Jr. Day (no school)', ne: 'मार्टिन लुथर किङ जुनियर दिवस (बिदा)', es: 'Día de Martin Luther King Jr. (no hay clases)' } },
  { id: 'pd-jan', start: '2027-01-29', off: true, label: PD },
  { id: 'conf-feb', start: '2027-02-12', off: true, label: CONF },
  { id: 'presidents', start: '2027-02-15', off: true, label: { en: "Presidents' Day (no school)", ne: 'राष्ट्रपति दिवस (बिदा)', es: 'Día de los Presidentes (no hay clases)' } },
  { id: 'mp3', start: '2027-03-25', off: false, label: MP },
  { id: 'good-friday', start: '2027-03-26', off: true, label: { en: 'Good Friday (no school)', ne: 'गुड फ्राइडे (बिदा)', es: 'Viernes Santo (no hay clases)' } },
  { id: 'spring-break', start: '2027-03-29', end: '2027-04-02', off: true, label: { en: 'Spring break (no school)', ne: 'वसन्त बिदा', es: 'Vacaciones de primavera (no hay clases)' } },
  { id: 'pd-may', start: '2027-05-04', off: true, label: PD },
  { id: 'memorial', start: '2027-05-31', off: true, label: { en: 'Memorial Day (no school)', ne: 'मेमोरियल डे (बिदा)', es: 'Día de los Caídos (no hay clases)' } },
  { id: 'last-day', start: '2027-06-03', off: false, label: { en: 'Last day of school', ne: 'स्कुलको अन्तिम दिन', es: 'Último día de clases' } },
];
