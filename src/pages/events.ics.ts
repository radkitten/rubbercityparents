import type { APIRoute } from 'astro';
import { upcomingEvents } from '../data/events';

// Subscribable feed of free and low-cost kids' events (English).
export const GET: APIRoute = () => {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const esc = (s: string) => s.replace(/[\;,]/g, (m) => '\\' + m).replace(/\n/g, '\\n');
  const ymd = (d: string) => d.replace(/-/g, '');
  const t = (d: string, hm: string) => `${ymd(d)}T${hm.replace(':', '')}00`;
  const events = upcomingEvents().map((e) => [
    'BEGIN:VEVENT',
    `UID:${e.id}@rubbercityparents.org`,
    `DTSTAMP:${stamp}`,
    e.start ? `DTSTART;TZID=America/New_York:${t(e.date, e.start)}` : `DTSTART;VALUE=DATE:${ymd(e.date)}`,
    e.end ? `DTEND;TZID=America/New_York:${t(e.date, e.end)}` : '',
    `SUMMARY:${esc(`${e.title} (${e.cost === 'low' && e.price ? e.price.en : 'Free'})`)}`,
    `LOCATION:${esc([e.place.name, e.place.address].filter(Boolean).join(', '))}`,
    `DESCRIPTION:${esc([e.what.en, e.note?.en, e.url].filter(Boolean).join('\n'))}`,
    `URL:${e.url}`,
    'END:VEVENT',
  ].filter(Boolean).join('\r\n'));
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rubber City Parents//Events//EN', 'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Free + cheap kids stuff in Akron (Rubber City Parents)', 'X-WR-TIMEZONE:America/New_York', 'X-PUBLISHED-TTL:PT12H',
    ...events, 'END:VCALENDAR',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
