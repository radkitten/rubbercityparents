import type { APIRoute } from 'astro';
import { DEADLINES } from '../data/deadlines';

// Subscribable calendar of every dated deadline (English labels).
export const GET: APIRoute = () => {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const esc = (s: string) => s.replace(/[\;,]/g, (m) => '\\' + m);
  const events = DEADLINES.filter((d) => d.date).map((d) => {
    const day = d.date!.replace(/-/g, '');
    return [
      'BEGIN:VEVENT',
      `UID:${d.id}-${day}@rubbercityparents.org`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${day}`,
      `SUMMARY:${esc(d.label.en)}`,
      d.url ? `URL:${d.url}` : '',
      'END:VEVENT',
    ].filter(Boolean).join('\r\n');
  });
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rubber City Parents//Deadlines//EN',
    'X-WR-CALNAME:Akron school deadlines (Rubber City Parents)',
    'X-PUBLISHED-TTL:PT12H',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
