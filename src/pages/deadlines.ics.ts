import type { APIRoute } from 'astro';
import { DEADLINES } from '../data/deadlines';
import { CALENDAR } from '../data/calendar';

// Subscribable calendar: homepage deadlines + every APS day off (English labels).
export const GET: APIRoute = () => {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const esc = (s: string) => s.replace(/[\\;,]/g, (m) => '\\' + m);
  const ymd = (d: string) => d.replace(/-/g, '');
  const nextDay = (d: string) => {
    const x = new Date(`${d}T12:00:00Z`);
    x.setUTCDate(x.getUTCDate() + 1);
    return x.toISOString().slice(0, 10).replace(/-/g, '');
  };
  const site = 'https://rubbercityparents.org';
  const events: string[] = [];

  for (const d of DEADLINES) {
    const start = d.time
      ? `DTSTART;TZID=America/New_York:${ymd(d.date)}T${d.time.replace(':', '')}00`
      : `DTSTART;VALUE=DATE:${ymd(d.date)}`;
    events.push([
      'BEGIN:VEVENT',
      `UID:${d.id}@rubbercityparents.org`,
      `DTSTAMP:${stamp}`,
      start,
      `SUMMARY:${esc(d.label.en)}`,
      d.url ? `URL:${d.url.startsWith('http') ? d.url : site + d.url}` : '',
      'END:VEVENT',
    ].filter(Boolean).join('\r\n'));
  }

  for (const c of CALENDAR.filter((c) => c.off || c.id === 'first-day' || c.id === 'last-day')) {
    events.push([
      'BEGIN:VEVENT',
      `UID:aps-${c.id}@rubbercityparents.org`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(c.start)}`,
      `DTEND;VALUE=DATE:${nextDay(c.end ?? c.start)}`,
      `SUMMARY:APS: ${esc(c.label.en)}`,
      `URL:${site}/calendar/`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ].join('\r\n'));
  }

  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rubber City Parents//Deadlines//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Akron school days off + deadlines (Rubber City Parents)',
    'X-WR-TIMEZONE:America/New_York',
    'X-PUBLISHED-TTL:PT12H',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
