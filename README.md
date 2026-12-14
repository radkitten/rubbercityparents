# rubbercityparents.org

Akron parent guide: plain-English APS news, deadlines, free stuff. English, नेपाली, Español.

## How it works
- Astro static site. Edit on `main`.
- GitHub Action builds and pushes `dist/` to the `deploy` branch.
- Hostinger Git deploy pulls `deploy` into `public_html`.

## Where things live
- `src/i18n.ts`: languages, UI strings, and the `LAUNCHED` switch (false = noindex + robots Disallow).
- `src/data/home.ts`: homepage copy in all three languages.
- `src/data/deadlines.ts`: deadlines. Dated ones feed `/deadlines.ics`.
- `src/layouts/BaseLayout.astro`: SEO head (canonical, hreflang, OG, JSON-LD). Build fails if a page has no title/description.

## Translations
Nepali and Spanish are AI drafts pending community review.

## Events calendar

`/events/` (and `/events.ics`) come from `src/data/events.ts`. Add an event to `EVENTS` with a date, times, cost (`free` or `low`), a short description in all three languages and the official link. Season-long things (Lock 3, holiday tours) go in `ONGOING`. Past events drop off on the daily rebuild.

## Icons

Icons come from [Lucide](https://lucide.dev) (ISC license) via `lucide-static`. Page icons and colors are set in `src/data/icons.ts`. The favicon is `public/favicon.svg` (a tire with a heart); the PNG and ICO versions are rendered from it.

## SEO

- **Titles and meta descriptions** for every page live in `src/data/seo.ts` (keep titles under ~60 characters, descriptions ~120–160). A page not listed there falls back to the title and description it sets itself.
- **Breadcrumbs** are built automatically in `BaseLayout.astro` from the page path, both on the page and as `BreadcrumbList` structured data.
- **Structured data**: every page gets Organization, WebSite, WebPage (or AboutPage, ContactPage, CollectionPage) and BreadcrumbList. Guides add Article; the events page adds Event items; the Guides and Families pages add ItemList.
- **Social share cards** are in `public/og/`, one per page and language. After adding or renaming a page, run `npm run build && python3 scripts/make_og.py && npm run build` to regenerate them (needs Python Playwright). Pages without a card use `public/og/default.png`.
