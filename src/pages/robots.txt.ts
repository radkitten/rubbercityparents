import type { APIRoute } from 'astro';
import { LAUNCHED, SITE } from '../i18n';

export const GET: APIRoute = () => {
  const body = LAUNCHED
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
