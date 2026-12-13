import type { Lang } from '../i18n';

// Free and low-cost things to do with kids in and around Akron.
// Add events here. Past events drop off automatically at build time (the site rebuilds daily).
// cost: 'free' or 'low' (low = under about $15 a person). price: what to show on the chip.
// Metro Parks programs with no fee listed are free; we label them that way.

type T = Record<Lang, string>;

export interface Place { name: string; address?: string; area: string }
export interface Event {
  id: string;
  date: string; // YYYY-MM-DD
  start?: string; // 24h HH:MM
  end?: string;
  title: string; // official event name, kept in English so people can find it
  what: T;
  place: Place;
  cost: 'free' | 'low';
  price?: T; // e.g. '$12'. Omit for plain "Free".
  note?: T; // registration, ages, tickets
  url: string;
  source: string; // where we checked it
}

const P = {
  natureRealm: { name: 'F.A. Seiberling Nature Realm', address: '1828 Smith Rd.', area: 'West Akron' },
  liberty: { name: 'Liberty Park Nature Center', address: '9999 Liberty Rd., Twinsburg', area: 'Twinsburg' },
  towpath: { name: 'Towpath Trail (check link for meeting spot)', area: 'Summit County' },
  firestoneMP: { name: 'Firestone Metro Park', area: 'South Akron' },
  libNW: { name: 'Northwest Akron Branch Library', address: '1720 Shatto Ave.', area: 'Northwest Akron' },
  libFirestone: { name: 'Firestone Park Branch Library', address: '1486 Aster Ave.', area: 'Firestone Park' },
  ellet: { name: 'Ellet Community Center', address: '2449 Wedgewood Dr.', area: 'Ellet' },
  libMain: { name: 'Main Library', address: '60 S. High St.', area: 'Downtown' },
  libKenmore: { name: 'Kenmore Branch Library', address: '969 Kenmore Blvd.', area: 'Kenmore' },
  ejThomas: { name: 'E.J. Thomas Performing Arts Hall', address: '198 Hill St.', area: 'Downtown / UA' },
  civic: { name: 'Akron Civic Theatre', address: '182 S. Main St.', area: 'Downtown' },
  kidsMuseum: { name: "Akron Children's Museum", address: '216 S. Main St.', area: 'Downtown' },
  artMuseum: { name: 'Akron Art Museum', address: '1 S. High St.', area: 'Downtown' },
} satisfies Record<string, Place>;

const SMP = 'Summit Metro Parks';
const SIGNAL = 'Signal Akron holiday events list';
const FREE_NO_FEE: T = { en: 'No fee listed', ne: 'कुनै शुल्क उल्लेख छैन', es: 'Sin costo indicado' };

// Akron Art Museum: free every Thursday, noon to 9 p.m. Closed Christmas Eve (Thu Dec 24, 2026).
const FREE_THURSDAYS = ['2026-12-17', '2026-12-31', '2027-01-07', '2027-01-14', '2027-01-21', '2027-01-28'].map<Event>((date) => ({
  id: `aam-free-thursday-${date}`,
  date,
  start: '12:00',
  end: '21:00',
  title: 'Free Thursday at the Akron Art Museum',
  what: {
    en: 'Galleries are free for everyone. Kids 17 and under are free every day.',
    ne: 'सबैका लागि ग्यालरी निःशुल्क। 17 वर्ष र कम उमेरका बच्चा हरेक दिन निःशुल्क।',
    es: 'Las galerías son gratis para todos. Menores de 18 siempre entran gratis.',
  },
  place: P.artMuseum,
  cost: 'free',
  url: 'https://akronartmuseum.org/visit/',
  source: 'Akron Art Museum',
}));

export const EVENTS: Event[] = [
  ...FREE_THURSDAYS,
  {
    id: 'lib-nw-winter-open-house-2026',
    date: '2026-12-19', start: '10:30', end: '12:30',
    title: 'Winter Open House',
    what: { en: 'Winter open house at the library.', ne: 'पुस्तकालयमा जाडोको खुला कार्यक्रम।', es: 'Puertas abiertas de invierno en la biblioteca.' },
    place: P.libNW, cost: 'free',
    url: 'https://services.akronlibrary.org/event/17481357', source: SIGNAL,
  },
  {
    id: 'smp-winter-ornaments-2026',
    date: '2026-12-19', start: '11:00', end: '13:00',
    title: 'Drop-In: Winter Ornaments',
    what: {
      en: 'Paint a wood ornament inspired by nature and take it home. All ages, drop in, while supplies last.',
      ne: 'प्रकृतिबाट प्रेरित काठको गहना रङ लगाएर घर लैजानुहोस्। सबै उमेर, जुनसुकै बेला आउनुहोस्, सामग्री रहुन्जेल।',
      es: 'Pinta un adorno de madera inspirado en la naturaleza y llévatelo. Todas las edades, sin cita, hasta agotar materiales.',
    },
    place: P.natureRealm, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/winter-ornaments/', source: SMP,
  },
  {
    id: 'tubachristmas-2026',
    date: '2026-12-19', start: '12:00', end: '13:30',
    title: 'TubaChristmas',
    what: {
      en: 'A stage full of tubas playing holiday songs. A second show starts at 2:30 p.m.',
      ne: 'धेरै ट्युबाले चाडपर्वका गीत बजाउने कार्यक्रम। दोस्रो कार्यक्रम दिउँसो 2:30 मा।',
      es: 'Un escenario lleno de tubas tocando canciones navideñas. Segunda función a las 2:30 p.m.',
    },
    place: P.ejThomas, cost: 'free',
    url: 'https://calendar.uakron.edu/event/26876-tubachristmas-2026-1200pm', source: SIGNAL,
  },
  {
    id: 'civic-holiday-movies-2026',
    date: '2026-12-19', start: '14:00',
    title: 'Holiday Movies: Elf and The Polar Express',
    what: {
      en: '"Elf" at 2 p.m. and "The Polar Express" at 6 p.m. Doors open at 1 p.m.',
      ne: '"Elf" दिउँसो 2 बजे र "The Polar Express" बेलुका 6 बजे। ढोका 1 बजे खुल्छ।',
      es: '"Elf" a las 2 p.m. y "The Polar Express" a las 6 p.m. Abren a la 1 p.m.',
    },
    place: P.civic, cost: 'free',
    note: { en: 'Free, but you need tickets.', ne: 'निःशुल्क, तर टिकट चाहिन्छ।', es: 'Gratis, pero necesitas boletos.' },
    url: 'https://akroncivic.com/wayside-holiday-movie-elf-and-the-polar-express-2026-12-19', source: SIGNAL,
  },
  {
    id: 'smp-campfire-open-house-2026',
    date: '2026-12-20', start: '12:00', end: '15:00',
    title: 'Campfire Open House',
    what: {
      en: 'Roast marshmallows, feed chickadees, a trail game, hot chocolate and a winter craft. All ages.',
      ne: 'मार्शमेलो पोल्ने, चरालाई दाना दिने, बाटोमा खेल, तातो चकलेट र जाडोको हस्तकला। सबै उमेर।',
      es: 'Malvaviscos en la fogata, alimentar pajaritos, un juego en el sendero, chocolate caliente y una manualidad. Todas las edades.',
    },
    place: P.liberty, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/campfire-open-house-2/', source: SMP,
  },
  {
    id: 'lib-firestone-holiday-party-2026',
    date: '2026-12-21', start: '12:00', end: '15:00',
    title: 'Holiday Party',
    what: { en: 'Holiday party at the library.', ne: 'पुस्तकालयमा चाडपर्व पार्टी।', es: 'Fiesta navideña en la biblioteca.' },
    place: P.libFirestone, cost: 'free',
    url: 'https://services.akronlibrary.org/event/17520924', source: SIGNAL,
  },
  {
    id: 'lib-ellet-holiday-open-house-2026',
    date: '2026-12-21', start: '13:00', end: '15:00',
    title: 'Holiday Open House',
    what: { en: 'Library holiday open house at the community center.', ne: 'सामुदायिक केन्द्रमा पुस्तकालयको चाडपर्व खुला कार्यक्रम।', es: 'Puertas abiertas navideñas de la biblioteca en el centro comunitario.' },
    place: P.ellet, cost: 'free',
    url: 'https://services.akronlibrary.org/event/17642901', source: SIGNAL,
  },
  {
    id: 'lib-main-teen-winter-party-2026',
    date: '2026-12-21', start: '15:00', end: '17:00',
    title: 'Teen Winter Party',
    what: { en: 'Winter party for teens.', ne: 'किशोरकिशोरीका लागि जाडो पार्टी।', es: 'Fiesta de invierno para adolescentes.' },
    place: P.libMain, cost: 'free',
    url: 'https://services.akronlibrary.org/event/17659491', source: SIGNAL,
  },
  {
    id: 'smp-winter-solstice-stroll-2026',
    date: '2026-12-21', start: '18:30', end: '20:30',
    title: 'Winter Solstice Stroll',
    what: {
      en: 'A short walk on a luminary-lit trail with a reindeer story, then hot chocolate by the fire. All ages.',
      ne: 'दियोले उज्यालो बाटोमा छोटो हिँडाइ र रेनडियरको कथा, त्यसपछि आगोछेउ तातो चकलेट। सबै उमेर।',
      es: 'Una caminata corta por un sendero con luminarias y un cuento de renos, luego chocolate caliente junto al fuego. Todas las edades.',
    },
    place: P.liberty, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/winter-solstice-stroll/', source: SMP,
  },
  {
    id: 'lib-kenmore-shrek-2026',
    date: '2026-12-26', start: '12:00', end: '13:00',
    title: 'Deck the Halls with Shrek',
    what: { en: 'Shrek-themed holiday fun at the library.', ne: 'पुस्तकालयमा Shrek विषयको चाडपर्व रमाइलो।', es: 'Diversión navideña con tema de Shrek en la biblioteca.' },
    place: P.libKenmore, cost: 'free',
    url: 'https://services.akronlibrary.org/event/17659342', source: SIGNAL,
  },
  {
    id: 'smp-cool-winters-hike-2026',
    date: '2026-12-27', start: '13:00', end: '14:30',
    title: "Cool Winter's Hike",
    what: {
      en: 'A 1.4-mile guided hike on the Seneca Trail. Best for school-age kids and up.',
      ne: 'Seneca Trail मा 1.4 माइलको निर्देशित हिँडाइ। स्कुल उमेर र माथिका बच्चाका लागि राम्रो।',
      es: 'Una caminata guiada de 1.4 millas por el Seneca Trail. Mejor para niños en edad escolar y mayores.',
    },
    place: P.natureRealm, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/cool-winters-hike/', source: SMP,
  },
  {
    id: 'acm-make-believe-midnight-2026',
    date: '2026-12-30', start: '10:00', end: '18:00',
    title: 'Make Believe Midnight',
    what: {
      en: 'A kid-friendly New Year\'s countdown with crafts and a balloon drop. Pick a session: 10 a.m., 1 p.m. or 4 p.m.',
      ne: 'बच्चाका लागि नयाँ वर्षको काउन्टडाउन, हस्तकला र बेलुन खसाल्ने कार्यक्रम। सत्र छान्नुहोस्: बिहान 10, दिउँसो 1 वा 4 बजे।',
      es: 'Cuenta regresiva de Año Nuevo para niños, con manualidades y lluvia de globos. Elige sesión: 10 a.m., 1 p.m. o 4 p.m.',
    },
    place: P.kidsMuseum, cost: 'low',
    price: { en: '$12', ne: '$12', es: '$12' },
    note: { en: 'Timed tickets, can sell out. Buy online.', ne: 'समय तोकिएको टिकट, सकिन सक्छ। अनलाइन किन्नुहोस्।', es: 'Boletos por horario, pueden agotarse. Cómpralos en línea.' },
    url: 'https://akronkids.org/calendar/special-events/make-believe-midnight-2026', source: SIGNAL,
  },
  {
    id: 'smp-schools-out-smores-2026',
    date: '2026-12-30', start: '12:30', end: '13:30',
    title: "School's Out S'mores",
    what: {
      en: "Campfire stories and deluxe s'mores with a naturalist. All ages, while supplies last.",
      ne: 'प्रकृतिविद्सँग आगोछेउ कथा र स्मोर्स। सबै उमेर, सामग्री रहुन्जेल।',
      es: 'Cuentos junto a la fogata y s\'mores con un naturalista. Todas las edades, hasta agotar existencias.',
    },
    place: P.natureRealm, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/schools-out-smores/', source: SMP,
  },
  {
    id: 'smp-smore-birds-2027',
    date: '2027-01-09', start: '12:00', end: '15:00',
    title: "S'more Birds, Please!",
    what: { en: 'Campfire open house with birds and s\'mores.', ne: 'चरा र स्मोर्ससहित आगोछेउ खुला कार्यक्रम।', es: 'Puertas abiertas con fogata, pájaros y s\'mores.' },
    place: P.natureRealm, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/smore-birds-please/', source: SMP,
  },
  {
    id: 'smp-nature-tales-2027-01-15',
    date: '2027-01-15', start: '10:30', end: '11:00',
    title: 'Nature Tales',
    what: { en: 'Nature storytime for little kids with a grown-up.', ne: 'साना बच्चा र अभिभावकका लागि प्रकृति कथा।', es: 'Cuentos de naturaleza para niños pequeños con un adulto.' },
    place: P.liberty, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/nature-tales-6/', source: SMP,
  },
  {
    id: 'smp-intro-archery-2027-01-17',
    date: '2027-01-17', start: '10:30', end: '12:00',
    title: 'Intro to Archery',
    what: { en: 'Learn archery basics. Ages 9 and up, at least 50 inches tall.', ne: 'धनुर्विद्याका आधारभूत कुरा सिक्नुहोस्। 9 वर्ष र माथि, कम्तीमा 50 इन्च अग्लो।', es: 'Aprende lo básico del tiro con arco. Desde 9 años, mínimo 50 pulgadas de estatura.' },
    place: P.firestoneMP, cost: 'low',
    price: { en: '$10', ne: '$10', es: '$10' },
    note: { en: 'Registration required.', ne: 'दर्ता आवश्यक।', es: 'Requiere inscripción.' },
    url: 'https://www.summitmetroparks.org/programs-events/month/2027-01/', source: SMP,
  },
  {
    id: 'smp-drop-in-hibernation-2027',
    date: '2027-01-17', start: '12:00', end: '15:00',
    title: 'Drop-in Discovery: Hibernation',
    what: { en: 'Drop in and learn how animals make it through winter. All ages.', ne: 'जनावरहरूले जाडो कसरी काट्छन् भनेर सिक्नुहोस्। सबै उमेर।', es: 'Pasa a aprender cómo los animales sobreviven el invierno. Todas las edades.' },
    place: P.liberty, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/drop-in-discovery-hibernation/', source: SMP,
  },
  {
    id: 'smp-mlk-seed-balls-2027',
    date: '2027-01-18', start: '10:00', end: '12:00',
    title: 'MLK Day of Service: Seed Balls',
    what: { en: 'Make seed balls for the parks on MLK Day. No school that day.', ne: 'MLK दिवसमा पार्कका लागि बीउका डल्ला बनाउनुहोस्। त्यो दिन स्कुल बिदा।', es: 'Haz bolitas de semillas para los parques en el Día de MLK. No hay clases ese día.' },
    place: P.towpath, cost: 'free',
    note: { en: 'Registration required.', ne: 'दर्ता आवश्यक।', es: 'Requiere inscripción.' },
    url: 'https://www.summitmetroparks.org/programs-events/month/2027-01/', source: SMP,
  },
  {
    id: 'smp-kinderealm-2027-01-20',
    date: '2027-01-20', start: '10:30', end: '11:30',
    title: 'Kinderealm: Sleeping Seeds',
    what: { en: 'Nature class for ages 3 to 6 with a grown-up.', ne: '3 देखि 6 वर्षका बच्चा र अभिभावकका लागि प्रकृति कक्षा।', es: 'Clase de naturaleza para niños de 3 a 6 años con un adulto.' },
    place: P.liberty, cost: 'free',
    note: { en: 'Registration required.', ne: 'दर्ता आवश्यक।', es: 'Requiere inscripción.' },
    url: 'https://www.summitmetroparks.org/program-events/kinderealm-sleeping-seeds-2/', source: SMP,
  },
  {
    id: 'smp-kinderealm-2027-01-27',
    date: '2027-01-27', start: '10:30', end: '11:30',
    title: 'Kinderealm: Sleeping Seeds',
    what: { en: 'Nature class for ages 3 to 6 with a grown-up.', ne: '3 देखि 6 वर्षका बच्चा र अभिभावकका लागि प्रकृति कक्षा।', es: 'Clase de naturaleza para niños de 3 a 6 años con un adulto.' },
    place: P.towpath, cost: 'free',
    note: { en: 'Registration required.', ne: 'दर्ता आवश्यक।', es: 'Requiere inscripción.' },
    url: 'https://www.summitmetroparks.org/program-events/kinderealm-sleeping-seeds-3/', source: SMP,
  },
  {
    id: 'smp-young-birders-2027-01-30',
    date: '2027-01-30', start: '10:00', end: '11:00',
    title: 'Young Birders: Notable Nuthatches',
    what: { en: 'Birdwatching for kids 8 and up.', ne: '8 वर्ष र माथिका बच्चाका लागि चरा अवलोकन।', es: 'Observación de aves para niños de 8 años en adelante.' },
    place: P.natureRealm, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/young-birders-nuthatches/', source: SMP,
  },
  {
    id: 'smp-whodunnit-tracks-2027-01-31',
    date: '2027-01-31', start: '14:00', end: '15:30',
    title: 'Whodunnit? Tracks for Kids',
    what: { en: 'Be an animal detective and read tracks in the snow.', ne: 'जनावरको जासुस बनेर हिउँमा पाइला पढ्नुहोस्।', es: 'Sé detective de animales y lee huellas en la nieve.' },
    place: { name: 'Summit Metro Parks (see link for location)', area: 'Summit County' }, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/whodunnit-tracks-for-kids-2/', source: SMP,
  },
];

// Things that run all season, shown above the day-by-day list.
export interface Ongoing { id: string; until: string; title: string; what: T; place: Place; cost: 'free' | 'low'; price?: T; url: string }
export const ONGOING: Ongoing[] = [
  {
    id: 'lock3-winterblast',
    until: '2027-01-31', // season runs into February; update when the city posts the end date
    title: 'Winterblast at Lock 3',
    what: {
      en: 'Free to walk in: holiday displays, Archie the Talking Snowman, the ice rink. Skating costs extra (last season: $10 with skate rental, $5 with your own skates). Wed–Thu 3–9 p.m., Fri–Sat 11 a.m.–11 p.m., Sun 11 a.m.–6 p.m. Closed Mon–Tue.',
      ne: 'प्रवेश निःशुल्क: चाडपर्वका सजावट, Archie बोल्ने हिउँमानव, आइस रिङ्क। स्केटिङको छुट्टै शुल्क (गत सिजन: स्केट भाडासहित $10, आफ्नै स्केटसँग $5)। बुध–बिहि दिउँसो 3–बेलुका 9, शुक्र–शनि बिहान 11–राति 11, आइत बिहान 11–बेलुका 6। सोम–मंगल बन्द।',
      es: 'Entrada gratis: decoraciones navideñas, Archie el muñeco de nieve que habla, la pista de hielo. Patinar cuesta aparte (temporada pasada: $10 con renta de patines, $5 con los tuyos). Mié–jue 3–9 p.m., vie–sáb 11 a.m.–11 p.m., dom 11 a.m.–6 p.m. Cerrado lun–mar.',
    },
    place: { name: 'Lock 3', address: '200 S. Main St.', area: 'Downtown' },
    cost: 'free',
    price: { en: 'Free entry · skating $5–$10', ne: 'निःशुल्क प्रवेश · स्केटिङ $5–$10', es: 'Entrada gratis · patinar $5–$10' },
    url: 'https://akronohio.gov/departments/lock_3/winter_activities.php',
  },
  {
    id: 'hower-house-holiday',
    until: '2026-12-27',
    title: 'Holiday Tours at Hower House',
    what: {
      en: 'A Victorian mansion decorated for the holidays. Thu–Sat noon–3 p.m., Sun 1–4 p.m. Closed Christmas Eve and Christmas.',
      ne: 'चाडपर्वका लागि सजाइएको पुरानो भिक्टोरियन महल। बिहि–शनि दिउँसो 12–3, आइत 1–4। क्रिसमस इभ र क्रिसमसमा बन्द।',
      es: 'Una mansión victoriana decorada para las fiestas. Jue–sáb 12–3 p.m., dom 1–4 p.m. Cerrado Nochebuena y Navidad.',
    },
    place: { name: 'Hower House Museum', address: '302 E. Buchtel Ave.', area: 'Downtown / UA' },
    cost: 'low',
    price: { en: 'Free–$10', ne: 'निःशुल्क–$10', es: 'Gratis–$10' },
    url: 'https://www.uakron.edu/howerhousemuseum/visit-us/',
  },
];

export function today() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
}
export function upcomingEvents() {
  const t = today();
  return EVENTS.filter((e) => e.date >= t).sort((a, b) => (a.date + (a.start ?? '')).localeCompare(b.date + (b.start ?? '')));
}
export function currentOngoing() {
  const t = today();
  return ONGOING.filter((o) => o.until >= t);
}
