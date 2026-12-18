import type { Lang } from '../i18n';

// Summer camps for Akron kids. Facts are from each provider's own page or Signal Akron (checked 2026-12-17).
// Most 2027 details aren't posted yet, so `cost` and `when` say what the camp did in summer 2026.
// Update each entry as 2027 info posts, and bump CAMPS_CHECKED.
//
// FEATURED LISTINGS: set `featured: true` only for a paid placement. Featured camps show at the top
// in their own band with a "Featured · paid listing" label in every language. Free listings never
// get worse treatment because someone else paid. See /how-we-make-money/.

type T = Record<Lang, string>;

export interface Camp {
  id: string;
  name: string; // official name, kept in English
  org: string;
  ages: T;
  where: T;
  what: T;
  cost: T; // what it cost last summer, or "free"
  free: boolean; // free for at least some Akron kids
  aid?: boolean; // financial help or publicly funded child care accepted
  when: T; // when sign-ups opened last year / are open now
  url: string;
  featured?: boolean;
  featuredUntil?: string; // YYYY-MM-DD, featured band drops it after this date
}

export const CAMPS_CHECKED = '2026-12-17';

export const CAMPS: Camp[] = [
  {
    id: 'camp-invention',
    name: 'Camp Invention',
    org: 'National Inventors Hall of Fame',
    ages: { en: 'Entering grades K to 6', ne: 'कक्षा K देखि 6 मा जाने', es: 'Entrando a K hasta 6.º grado' },
    where: { en: 'Akron sites, including APS CLCs', ne: 'एक्रनका स्थानहरू, APS CLC सहित', es: 'Sedes en Akron, incluidos CLC de APS' },
    what: {
      en: 'A week of hands-on building and STEM projects. In 2026 a foundation grant made it free for rising 1st to 6th graders at several APS CLCs.',
      ne: 'एक हप्ता हातैले बनाउने र STEM परियोजना। 2026 मा एउटा फाउन्डेसनको अनुदानले केही APS CLC मा कक्षा 1 देखि 6 मा जाने बच्चाका लागि निःशुल्क बनायो।',
      es: 'Una semana de construir y proyectos de ciencia y tecnología. En 2026 una beca de una fundación la hizo gratis para quienes entraban a 1.º a 6.º grado en varios CLC de APS.',
    },
    cost: { en: 'Free at some APS sites in 2026. Paid sites offer payment plans.', ne: '2026 मा केही APS स्थानमा निःशुल्क। सशुल्क स्थानमा किस्तामा तिर्न मिल्छ।', es: 'Gratis en algunas sedes de APS en 2026. Las sedes pagadas ofrecen planes de pago.' },
    free: true,
    when: { en: 'Preregistration for summer 2027 is open now.', ne: '2027 को गर्मीका लागि पूर्व-दर्ता अहिले खुला छ।', es: 'La preinscripción para el verano 2027 ya está abierta.' },
    url: 'https://www.invent.org/program-search/camp-invention/oh01/10147',
  },
  {
    id: 'aps-summer',
    name: 'APS Summer Adventure',
    org: 'Akron Public Schools',
    ages: { en: 'APS students, incoming K to high school', ne: 'APS विद्यार्थी, आउँदो K देखि हाई स्कुलसम्म', es: 'Estudiantes de APS, de kínder a preparatoria' },
    where: { en: 'APS schools across Akron', ne: 'एक्रनभरका APS स्कुलहरू', es: 'Escuelas de APS en todo Akron' },
    what: {
      en: 'About 30 camps in June, July and August, from reading and math boosts to Dinosaur Digs and Survivor Camp. Budget cuts shrank capacity in 2026, so sign up early.',
      ne: 'जुन, जुलाई र अगस्टमा करिब 30 वटा क्याम्प, पढाइ र गणितदेखि डाइनोसर खन्ने र सर्भाइभर क्याम्पसम्म। 2026 मा बजेट कटौतीले ठाउँ घट्यो, त्यसैले छिट्टै दर्ता गर्नुहोस्।',
      es: 'Unos 30 campamentos en junio, julio y agosto, desde lectura y matemáticas hasta excavar dinosaurios y Survivor Camp. Los recortes redujeron cupos en 2026, así que inscríbete temprano.',
    },
    cost: { en: 'Many are free for APS families.', ne: 'धेरैजसो APS परिवारका लागि निःशुल्क।', es: 'Muchos son gratis para familias de APS.' },
    free: true,
    when: { en: 'Sign-ups opened April 20 last year, through SchoolJoy.', ne: 'गत वर्ष अप्रिल 20 मा SchoolJoy मार्फत दर्ता खुल्यो।', es: 'La inscripción abrió el 20 de abril el año pasado, por SchoolJoy.' },
    url: 'https://ccaa.akronschools.com/expanded-learning/summer-experiences',
  },
  {
    id: 'akron-rec',
    name: 'Akron Recreation & Parks camps',
    org: 'City of Akron',
    ages: { en: 'Preschool to teens, depends on the camp', ne: 'प्रिस्कुलदेखि किशोरसम्म, क्याम्पअनुसार', es: 'De preescolar a adolescentes, según el campamento' },
    where: { en: 'City community centers: Ellet, Firestone Park, Joy Park, Kenmore, Lawton Street, Mason Park, Northwest, Patterson Park, Reservoir Park, Summit Lake', ne: 'सहरका सामुदायिक केन्द्र: Ellet, Firestone Park, Joy Park, Kenmore, Lawton Street, Mason Park, Northwest, Patterson Park, Reservoir Park, Summit Lake', es: 'Centros comunitarios de la ciudad: Ellet, Firestone Park, Joy Park, Kenmore, Lawton Street, Mason Park, Northwest, Patterson Park, Reservoir Park, Summit Lake' },
    what: {
      en: 'Eight-week day camps at some centers, plus four-day theme camps all summer: golf, art, spy camp, games and more.',
      ne: 'केही केन्द्रमा आठ हप्ताको डे क्याम्प, साथै पूरा गर्मी चार दिने थिम क्याम्प: गल्फ, कला, स्पाई क्याम्प, खेल र अरू।',
      es: 'Campamentos de día de ocho semanas en algunos centros, más campamentos temáticos de cuatro días todo el verano: golf, arte, espías, juegos y más.',
    },
    cost: { en: 'Theme camps were $50 a week in 2024. Check RecDesk for each camp.', ne: '2024 मा थिम क्याम्प हप्ताको $50 थियो। हरेक क्याम्पका लागि RecDesk हेर्नुहोस्।', es: 'Los temáticos costaban $50 por semana en 2024. Revisa RecDesk para cada uno.' },
    free: false,
    when: { en: 'Online sign-ups on Akron RecDesk were open by April last year.', ne: 'गत वर्ष अप्रिलसम्म Akron RecDesk मा अनलाइन दर्ता खुलिसकेको थियो।', es: 'La inscripción en línea en Akron RecDesk ya estaba abierta en abril el año pasado.' },
    url: 'https://akron.recdesk.com/',
  },
  {
    id: 'camp-explore',
    name: 'Camp Explore (City Changers, Makers)',
    org: 'TomTod Ideas',
    ages: { en: 'Middle schoolers leaving grades 5 to 8', ne: 'कक्षा 5 देखि 8 सकेर निस्कने मिडल स्कुलका विद्यार्थी', es: 'Estudiantes que terminan 5.º a 8.º grado' },
    where: { en: 'Akron community centers and the University of Akron', ne: 'एक्रनका सामुदायिक केन्द्र र University of Akron', es: 'Centros comunitarios de Akron y la University of Akron' },
    what: {
      en: 'Four-day camps where middle schoolers fix up spaces, run a block party, or build and tinker with local manufacturers.',
      ne: 'चार दिने क्याम्प, जहाँ मिडल स्कुलका विद्यार्थीले ठाउँ सुधार्छन्, ब्लक पार्टी चलाउँछन्, वा स्थानीय उत्पादकसँग बनाउँछन्।',
      es: 'Campamentos de cuatro días donde chicos de secundaria mejoran espacios, organizan una fiesta de cuadra o construyen con fabricantes locales.',
    },
    cost: { en: 'Free. The City of Akron and local sponsors paid for it in 2026.', ne: 'निःशुल्क। 2026 मा एक्रन सहर र स्थानीय प्रायोजकले खर्च बेहोरे।', es: 'Gratis. La Ciudad de Akron y patrocinadores locales lo pagaron en 2026.' },
    free: true,
    when: { en: 'Spring. Watch Signal Akron\'s free camps list.', ne: 'वसन्तमा। Signal Akron को निःशुल्क क्याम्प सूची हेर्नुहोस्।', es: 'En primavera. Revisa la lista de campamentos gratis de Signal Akron.' },
    url: 'https://signalakron.org/free-summer-camps-in-akron-from-day-camps-to-soccer-clubs/',
  },
  {
    id: 'ymca',
    name: 'Akron Area YMCA Summer Day Camp',
    org: 'Akron Area YMCA',
    ages: { en: 'Preschool (3 to 5) at some branches; school-age through about 12', ne: 'केही शाखामा प्रिस्कुल (3 देखि 5); स्कुल उमेरदेखि करिब 12 वर्षसम्म', es: 'Preescolar (3 a 5) en algunas sedes; edad escolar hasta unos 12 años' },
    where: { en: 'Several branches, including Firestone Park (camp at Voris CLC in 2026)', ne: 'धेरै शाखा, Firestone Park सहित (2026 मा Voris CLC मा क्याम्प)', es: 'Varias sedes, incluida Firestone Park (en Voris CLC en 2026)' },
    what: {
      en: 'Full-day camp, June to August, with swimming and field trips. Before and after care was included at most branches.',
      ne: 'जुनदेखि अगस्टसम्म पूरा दिनको क्याम्प, पौडी र भ्रमणसहित। धेरैजसो शाखामा बिहान र बेलुकीको हेरचाह समावेश थियो।',
      es: 'Campamento de día completo, de junio a agosto, con natación y excursiones. El cuidado antes y después estaba incluido en la mayoría de sedes.',
    },
    cost: { en: 'About $200 to $230 a week in 2026, plus a $40 sign-up fee waived for early birds.', ne: '2026 मा हप्ताको करिब $200 देखि $230, साथै छिटो दर्ता गरे माफ हुने $40 दर्ता शुल्क।', es: 'Unos $200 a $230 por semana en 2026, más $40 de inscripción que se perdona si te inscribes temprano.' },
    free: false,
    aid: true,
    when: { en: 'Sign-ups opened in February last year.', ne: 'गत वर्ष फेब्रुअरीमा दर्ता खुल्यो।', es: 'La inscripción abrió en febrero el año pasado.' },
    url: 'https://www.akronymca.org/',
  },
  {
    id: 'zoocamp',
    name: 'Akron Zoo ZooCamp',
    org: 'Akron Zoo',
    ages: { en: 'Ages 6 to 16 (must have finished kindergarten); family camp for 3 and up', ne: '6 देखि 16 वर्ष (किन्डरगार्टेन सकेको हुनुपर्छ); 3 वर्षमाथिका लागि पारिवारिक क्याम्प', es: '6 a 16 años (deben haber terminado kínder); campamento familiar desde 3 años' },
    where: { en: 'Akron Zoo, 500 Edgewood Ave.', ne: 'Akron Zoo, 500 Edgewood Ave.', es: 'Akron Zoo, 500 Edgewood Ave.' },
    what: {
      en: 'Week-long animal camps with keeper visits and up-close encounters. Popular weeks sell out.',
      ne: 'हप्ता लामो जनावर क्याम्प, हेरचाहकर्तासँग भेट र नजिकबाट जनावर हेर्ने मौका। लोकप्रिय हप्ता चाँडै भरिन्छन्।',
      es: 'Campamentos de una semana con cuidadores y encuentros cercanos con animales. Las semanas populares se llenan.',
    },
    cost: { en: '$265 a week for full-day camps ($240 for zoo members) in 2026.', ne: '2026 मा पूरा दिनको क्याम्प हप्ताको $265 (सदस्यलाई $240)।', es: '$265 por semana el día completo ($240 para miembros) en 2026.' },
    free: false,
    when: { en: 'Watch the zoo\'s camp page in early spring.', ne: 'वसन्तको सुरुमा चिडियाखानाको क्याम्प पृष्ठ हेर्नुहोस्।', es: 'Revisa la página de campamentos del zoológico a inicios de la primavera.' },
    url: 'https://akronzoo.org/zoocamp',
  },
  {
    id: 'kids-museum',
    name: "Akron Children's Museum Summer Camp",
    org: "Akron Children's Museum",
    ages: { en: 'Ages 5 to 9', ne: '5 देखि 9 वर्ष', es: '5 a 9 años' },
    where: { en: 'Downtown, 216 S. Main St.', ne: 'डाउनटाउन, 216 S. Main St.', es: 'Centro, 216 S. Main St.' },
    what: {
      en: 'Monday to Friday science and art weeks, 9 a.m. to 4 p.m., with before and after care available.',
      ne: 'सोमबारदेखि शुक्रबार विज्ञान र कलाका हप्ता, बिहान 9 देखि बेलुका 4 सम्म, बिहान र बेलुकी हेरचाह उपलब्ध।',
      es: 'Semanas de ciencia y arte de lunes a viernes, 9 a.m. a 4 p.m., con cuidado antes y después disponible.',
    },
    cost: { en: 'Weekly tuition. Check the museum for 2027 prices.', ne: 'हप्तावार शुल्क। 2027 को मूल्यका लागि संग्रहालय हेर्नुहोस्।', es: 'Cuota semanal. Consulta al museo los precios de 2027.' },
    free: false,
    when: { en: 'Watch the museum site in spring.', ne: 'वसन्तमा संग्रहालयको साइट हेर्नुहोस्।', es: 'Revisa el sitio del museo en primavera.' },
    url: 'https://akronkids.org/',
  },
  {
    id: 'summer-reading',
    name: 'Summer Reading at the library',
    org: 'Akron-Summit County Public Library',
    ages: { en: 'Babies to adults', ne: 'शिशुदेखि वयस्कसम्म', es: 'De bebés a adultos' },
    where: { en: 'Every branch, or online', ne: 'हरेक शाखामा, वा अनलाइन', es: 'En cada sucursal, o en línea' },
    what: {
      en: 'Not a camp, but it fills days for free: read, log it, earn prizes like free books and a T-shirt, and hit library programs all summer.',
      ne: 'क्याम्प होइन, तर निःशुल्क दिन भरिन्छ: पढ्नुहोस्, रेकर्ड राख्नुहोस्, निःशुल्क किताब र टी-शर्ट जस्ता पुरस्कार जित्नुहोस्, र पूरा गर्मी पुस्तकालयका कार्यक्रममा जानुहोस्।',
      es: 'No es un campamento, pero llena los días gratis: lee, regístralo, gana premios como libros gratis y una camiseta, y ve a programas de la biblioteca todo el verano.',
    },
    cost: { en: 'Free', ne: 'निःशुल्क', es: 'Gratis' },
    free: true,
    when: { en: 'Ran June 8 to Aug. 1 last year.', ne: 'गत वर्ष जुन 8 देखि अगस्ट 1 सम्म चल्यो।', es: 'Fue del 8 de junio al 1 de agosto el año pasado.' },
    url: 'https://www.akronlibrary.org/summer-reading',
  },
];

/** Featured (paid) camps still inside their paid window, then everyone else. */
export function splitCamps(today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' })) {
  const isFeatured = (c: Camp) => !!c.featured && (!c.featuredUntil || c.featuredUntil >= today);
  return { featured: CAMPS.filter(isFeatured), regular: CAMPS.filter((c) => !isFeatured(c)) };
}
