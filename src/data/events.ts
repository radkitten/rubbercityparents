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
  lock3: { name: 'Lock 3', address: '200 S. Main St.', area: 'Downtown' },
  zoo: { name: 'Akron Zoo', address: '500 Edgewood Ave.', area: 'West Akron' },
} satisfies Record<string, Place>;

const SMP = 'Summit Metro Parks';
const SIGNAL = 'Signal Akron holiday events list';
const FREE_NO_FEE: T = { en: 'No fee listed', ne: 'कुनै शुल्क उल्लेख छैन', es: 'Sin costo indicado' };

// Akron Art Museum: free every Thursday, noon to 9 p.m. Closed Christmas Eve (Thu Dec 24, 2026). Checked Dec 20, 2026.
const FREE_THURSDAYS = ['2026-12-31', '2027-01-07', '2027-01-14', '2027-01-21', '2027-01-28'].map<Event>((date) => ({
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
    place: P.liberty, cost: 'free', price: { en: 'Free', ne: 'निःशुल्क', es: 'Gratis' },
    note: { en: 'Registration required, opened Dec. 1. A few spots left as of Dec. 20.', ne: 'दर्ता आवश्यक, डिसेम्बर 1 देखि खुला। डिसेम्बर 20 सम्म केही ठाउँ बाँकी।', es: 'Requiere inscripción, abrió el 1 de dic. Quedaban pocos lugares al 20 de dic.' },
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
    what: { en: 'Be an animal detective: learn tracking, solve a mystery, then hunt for tracks outside. For school-age kids and teens.', ne: 'जनावरको जासुस बन्नुहोस्: पाइला चिन्न सिक्नुहोस्, रहस्य सुल्झाउनुहोस्, अनि बाहिर पाइला खोज्नुहोस्। स्कुल उमेरका बच्चा र किशोरका लागि।', es: 'Sé detective de animales: aprende a rastrear, resuelve un misterio y busca huellas afuera. Para niños en edad escolar y adolescentes.' },
    place: { name: 'Summit Lake Nature Center', address: '411 Ira Ave.', area: 'South Akron' }, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/whodunnit-tracks-for-kids-2/', source: SMP,
  },
  {
    id: 'smp-jolly-for-holly-2026',
    date: '2026-12-23', start: '13:00', end: '14:30',
    title: 'Jolly for Holly',
    what: {
      en: 'Naturalist-led hike on the 1.4-mile Alder Trail about how hollies stay green all winter. All ages.',
      ne: 'होली बोट जाडोभर कसरी हरियो रहन्छ भनेर प्रकृतिविद्सँग 1.4 माइलको Alder Trail मा हिँडाइ। सबै उमेर।',
      es: 'Caminata guiada por un naturalista en el Alder Trail de 1.4 millas sobre cómo el acebo sigue verde todo el invierno. Todas las edades.',
    },
    place: { name: 'Goodyear Heights Metro Park, Pioneer Area', address: '550 Frazier Ave.', area: 'East Akron' }, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/jolly-for-holly-2/', source: SMP,
  },
  {
    id: 'lock3-santa-2026-12-23',
    date: '2026-12-23', start: '18:00', end: '20:00',
    title: 'Visit with Santa at Lock 3',
    what: {
      en: 'Last Santa night of the season at Winterblast. Free to get in. Skating costs extra.',
      ne: 'Winterblast मा यो सिजनको अन्तिम सान्ता रात। प्रवेश निःशुल्क। स्केटिङको छुट्टै शुल्क।',
      es: 'Última noche con Santa de la temporada en Winterblast. Entrada gratis. Patinar cuesta aparte.',
    },
    place: P.lock3, cost: 'free',
    url: 'https://www.akronohio.gov/departments/lock_3/winterblast.php', source: 'City of Akron',
  },
  {
    id: 'aam-mlk-day-2027',
    date: '2027-01-18', start: '12:00', end: '17:00',
    title: 'MLK Day at the Akron Art Museum',
    what: {
      en: 'Free museum day for MLK Day. No school that day.',
      ne: 'MLK दिवसमा संग्रहालय निःशुल्क। त्यो दिन स्कुल बिदा।',
      es: 'Museo gratis por el Día de MLK. No hay clases ese día.',
    },
    place: P.artMuseum, cost: 'free',
    url: 'https://akronartmuseum.org/calendar/', source: 'Akron Art Museum',
  },
  {
    id: 'zoo-mlk-day-2027',
    date: '2027-01-18', start: '11:00', end: '16:00',
    title: 'Martin Luther King Jr. Day at the Akron Zoo',
    what: {
      en: 'Free zoo admission for everyone to honor Dr. King. Parking is free too.',
      ne: 'डा. किङको सम्मानमा सबैका लागि चिडियाखाना निःशुल्क। पार्किङ पनि निःशुल्क।',
      es: 'Entrada gratis al zoológico para todos en honor al Dr. King. El estacionamiento también es gratis.',
    },
    place: P.zoo, cost: 'free',
    url: 'https://www.akronzoo.org/martin-luther-king-jr-day', source: 'Akron Zoo',
  },
  {
    id: 'smp-hot-chocolate-hike-2027',
    date: '2027-01-23', start: '12:00', end: '13:30',
    title: 'Hot Chocolate Hike',
    what: {
      en: 'Grab hot chocolate (or bring your own drink) and hike the 1.3-mile Firefly Trail. All ages. Dress for the weather.',
      ne: 'तातो चकलेट लिनुहोस् (वा आफ्नै पेय ल्याउनुहोस्) र 1.3 माइलको Firefly Trail हिँड्नुहोस्। सबै उमेर। मौसमअनुसार लुगा लगाउनुहोस्।',
      es: 'Toma chocolate caliente (o trae tu bebida) y camina el Firefly Trail de 1.3 millas. Todas las edades. Vístete para el clima.',
    },
    place: { name: 'Munroe Falls Metro Park, Lake Area', address: '521 S. River Rd., Munroe Falls', area: 'Munroe Falls' }, cost: 'free', price: FREE_NO_FEE,
    url: 'https://www.summitmetroparks.org/program-events/hot-chocolate-hike-2/', source: SMP,
  },
  {
    id: 'dap-frost-fest-2027',
    date: '2027-01-23', start: '12:00', end: '17:00',
    title: 'Downtown Akron Frost Fest',
    what: {
      en: 'Ice carving, costumed characters, kids activities, live music and a hot cocoa and cookie crawl around downtown, plus Winterblast at Lock 3.',
      ne: 'डाउनटाउनभरि बरफ कुँद्ने, पोशाक लगाएका पात्र, बच्चाका गतिविधि, लाइभ संगीत र तातो कोको र कुकी घुमाइ, साथै Lock 3 मा Winterblast।',
      es: 'Esculturas de hielo, personajes disfrazados, actividades para niños, música en vivo y una ruta de chocolate caliente y galletas por el centro, más Winterblast en Lock 3.',
    },
    place: { name: 'Downtown Akron and Lock 3', area: 'Downtown' }, cost: 'free', price: FREE_NO_FEE,
    note: { en: 'Skating at Lock 3 costs extra.', ne: 'Lock 3 मा स्केटिङको छुट्टै शुल्क।', es: 'Patinar en Lock 3 cuesta aparte.' },
    url: 'https://www.downtownakron.com/event/2027-downtown-akron-frost-fest', source: 'Downtown Akron Partnership',
  },
];

// Things that run all season, shown above the day-by-day list.
export interface Ongoing { id: string; until: string; title: string; what: T; place: Place; cost: 'free' | 'low'; price?: T; url: string }
export const ONGOING: Ongoing[] = [
  {
    id: 'lock3-winterblast',
    until: '2027-02-15', // Winterblast runs select days through Feb. 15 (confirmed Nov 2026). Holiday hours checked Dec 20, 2026.
    title: 'Winterblast at Lock 3',
    what: {
      en: 'Free to walk in: Holiday Lane displays, Archie the Talking Snowman (talks through Dec. 31), the ice rink. Skating costs extra ($10 with skate rental, $5 with your own). Kids 8 and under get a free skate aid for 30 minutes. Wed to Thu 3 to 9 p.m., Fri to Sat 11 a.m. to 11 p.m., Sun 11 a.m. to 6 p.m., closed Mon to Tue. Winter break: open 11 a.m. to 9 p.m. Dec. 21, 22, 23, 28, 29 and 30; 11 a.m. to 6 p.m. Dec. 24, Dec. 31 and MLK Day (Jan. 18). Closed Christmas and New Year\'s Day.',
      ne: 'प्रवेश निःशुल्क: Holiday Lane सजावट, Archie बोल्ने हिउँमानव (डिसेम्बर 31 सम्म बोल्छ), आइस रिङ्क। स्केटिङको छुट्टै शुल्क (स्केट भाडासहित $10, आफ्नै स्केटसँग $5)। 8 वर्ष र कमका बच्चालाई 30 मिनेट निःशुल्क स्केट सहायक। बुध देखि बिहि दिउँसो 3 देखि बेलुका 9, शुक्र देखि शनि बिहान 11 देखि राति 11, आइत बिहान 11 देखि बेलुका 6, सोम र मंगल बन्द। जाडो बिदा: डिसेम्बर 21, 22, 23, 28, 29 र 30 बिहान 11 देखि राति 9; डिसेम्बर 24, 31 र MLK दिवस (जनवरी 18) बिहान 11 देखि बेलुका 6। क्रिसमस र नयाँ वर्षको दिन बन्द।',
      es: 'Entrada gratis: decoraciones de Holiday Lane, Archie el muñeco de nieve que habla (hasta el 31 de dic.), la pista de hielo. Patinar cuesta aparte ($10 con renta de patines, $5 con los tuyos). Niños de 8 años o menos usan gratis un apoyo para patinar por 30 minutos. Mié a jue 3 a 9 p.m., vie a sáb 11 a.m. a 11 p.m., dom 11 a.m. a 6 p.m., cerrado lun y mar. Vacaciones: abierto 11 a.m. a 9 p.m. el 21, 22, 23, 28, 29 y 30 de dic.; 11 a.m. a 6 p.m. el 24 y 31 de dic. y el Día de MLK (18 de ene.). Cerrado en Navidad y Año Nuevo.',
    },
    place: P.lock3,
    cost: 'free',
    price: { en: 'Free entry · skating $5 to $10', ne: 'निःशुल्क प्रवेश · स्केटिङ $5 देखि $10', es: 'Entrada gratis · patinar $5 a $10' },
    url: 'https://www.akronohio.gov/departments/lock_3/winterblast.php',
  },
  {
    id: 'acm-delight-nights',
    until: '2027-01-31', // "Every Thursday", no end date posted. Re-check monthly.
    title: "Delight Nights at Akron Children's Museum",
    what: {
      en: 'Thursday nights, 5 to 8 p.m. Cheaper evening play. No registration. Bring a bag of clean recyclables for the makerspace if you can. Check the museum before holiday Thursdays.',
      ne: 'हरेक बिहिबार बेलुका 5 देखि 8। सस्तो साँझको खेल। दर्ता चाहिँदैन। सके मेकरस्पेसका लागि सफा पुनःप्रयोग सामग्रीको झोला ल्याउनुहोस्। चाडपर्वका बिहिबार अघि संग्रहालयमा जाँच्नुहोस्।',
      es: 'Jueves en la noche, 5 a 8 p.m. Juego por la tarde más barato. Sin inscripción. Si puedes, trae una bolsa de reciclables limpios para el makerspace. Confirma con el museo antes de los jueves festivos.',
    },
    place: P.kidsMuseum,
    cost: 'low',
    price: { en: '$8, members free', ne: '$8, सदस्य निःशुल्क', es: '$8, miembros gratis' },
    url: 'https://akronkids.org/calendar/programs/delight-nights-every-thursday',
  },
  {
    id: 'hower-house-holiday',
    until: '2026-12-27',
    title: 'Holiday Tours at Hower House',
    what: {
      en: 'A Victorian mansion decorated for the holidays. Thu to Sat noon to 3 p.m., Sun 1 to 4 p.m. Closed Christmas Eve and Christmas.',
      ne: 'चाडपर्वका लागि सजाइएको पुरानो भिक्टोरियन महल। बिहि देखि शनि दिउँसो 12 देखि 3, आइत 1 देखि 4। क्रिसमस इभ र क्रिसमसमा बन्द।',
      es: 'Una mansión victoriana decorada para las fiestas. Jue a sáb 12 a 3 p.m., dom 1 a 4 p.m. Cerrado Nochebuena y Navidad.',
    },
    place: { name: 'Hower House Museum', address: '302 E. Buchtel Ave.', area: 'Downtown / UA' },
    cost: 'low',
    price: { en: 'Free to $10', ne: 'निःशुल्क देखि $10', es: 'Gratis a $10' },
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
