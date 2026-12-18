import type { IconName } from '../components/Icon.astro';
import type { Gem } from '../components/IconBadge.astro';

// One icon + color per page, used on homepage tiles and page headings.
export const PAGE_ICONS: Record<string, [IconName, Gem]> = {
  '/calendar/': ['calendar', 'sapphire'],
  '/enrollment/': ['school', 'emerald'],
  '/snow-days/': ['snow', 'teal'],
  '/school-meals/': ['meals', 'ruby'],
  '/food-help/': ['food', 'amethyst'],
  '/childcare/': ['baby', 'sapphire'],
  '/free-things-to-do/': ['trees', 'emerald'],
  '/iep-504/': ['puzzle', 'amethyst'],
  '/school-board/': ['megaphone', 'ruby'],
  '/events/': ['party', 'ruby'],
  '/summer-camps/': ['tent', 'teal'],
  '/families/lgbtq/': ['rainbow', 'ruby'],
  '/families/new-to-akron/': ['globe', 'sapphire'],
  '/families/caregivers/': ['home', 'emerald'],
  '/families/single-parents/': ['hand', 'amethyst'],
  '/families/foster-families/': ['foster', 'teal'],
};
