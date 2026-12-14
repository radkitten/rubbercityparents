import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import externalLinks from './integrations/external-links.mjs';

export default defineConfig({
  site: 'https://rubbercityparents.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ne', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    externalLinks(),
    sitemap({
      filter: (page) => !/\/(thanks|confirmed)\/$/.test(page),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ne: 'ne', es: 'es' },
      },
    }),
  ],
});
