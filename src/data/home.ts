import type { Lang } from '../i18n';

// Homepage copy for every language. Translations are AI drafts pending community review.
type L<T = string> = Record<Lang, T>;

export const HOME = {
  meta: {
    title: {
      en: 'Rubber City Parents | Akron Public Schools news, deadlines and free stuff',
      ne: 'Rubber City Parents | एक्रन पब्लिक स्कुलका समाचार, म्याद र निःशुल्क कुराहरू',
      es: 'Rubber City Parents | Noticias, fechas límite y cosas gratis de las escuelas de Akron',
    } as L,
    description: {
      en: 'Plain-English Akron Public Schools news, every deadline in one place, and free things to do with kids in Akron. In English, Nepali and Spanish.',
      ne: 'एक्रन पब्लिक स्कुलका समाचार सरल भाषामा, सबै म्याद एकै ठाउँमा, र एक्रनमा बच्चासँग गर्न सकिने निःशुल्क कुराहरू।',
      es: 'Noticias de Akron Public Schools en lenguaje sencillo, todas las fechas límite en un solo lugar y cosas gratis para hacer con niños en Akron.',
    } as L,
  },
  kicker: {
    en: 'For Akron Public Schools families · North Hill made',
    ne: 'एक्रन पब्लिक स्कुलका परिवारहरूका लागि · नर्थ हिलमा बनाइएको',
    es: 'Para familias de Akron Public Schools · Hecho en North Hill',
  } as L,
  h1: {
    en: { before: "What's happening at APS, what it means for ", hl: 'your kid', after: ', and what to do about it.' },
    ne: { before: 'APS मा के भइरहेको छ, ', hl: 'तपाईंको बच्चा', after: 'का लागि यसको अर्थ के हो, र तपाईं के गर्न सक्नुहुन्छ।' },
    es: { before: 'Qué pasa en APS, qué significa para ', hl: 'tu hijo', after: ' y qué puedes hacer.' },
  } as L<{ before: string; hl: string; after: string }>,
  sub: {
    en: 'Plain-English school news, every deadline in one place, and free stuff to do. Weekly. No spin, no paywall.',
    ne: 'सरल भाषामा स्कुलका समाचार, सबै म्याद एकै ठाउँमा, र निःशुल्क गर्न सकिने कुराहरू। हरेक हप्ता। कुनै पेवाल छैन।',
    es: 'Noticias escolares en lenguaje sencillo, todas las fechas límite en un solo lugar y cosas gratis para hacer. Cada semana. Sin rodeos, sin muro de pago.',
  } as L,
  signup: {
    en: { title: 'Get the Sunday email', sub: 'One email a week. English, नेपाली or Español.', label: 'Your email', button: 'Sign me up' },
    ne: { title: 'आइतबारको इमेल पाउनुहोस्', sub: 'हप्तामा एउटा इमेल। English, नेपाली वा Español।', label: 'तपाईंको इमेल', button: 'साइन अप गर्नुहोस्' },
    es: { title: 'Recibe el correo del domingo', sub: 'Un correo a la semana. English, नेपाली o Español.', label: 'Tu correo electrónico', button: 'Suscribirme' },
  } as L<{ title: string; sub: string; label: string; button: string }>,
  thisWeekTitle: { en: 'This week at APS', ne: 'यो हप्ता APS मा', es: 'Esta semana en APS' } as L,
  stories: [
    {
      href: 'https://rubbercityschools.org/closures/',
      en: { tag: 'Closures', title: 'The CLC closure plan, explained', blurb: 'Which buildings are on the list, when the board votes, and who to write before then.', cta: 'What you can do →' },
      ne: { tag: 'बन्द', title: 'CLC बन्द गर्ने योजना, सजिलो भाषामा', blurb: 'कुन भवनहरू सूचीमा छन्, बोर्डले कहिले मतदान गर्छ, र त्यसअघि कसलाई लेख्ने।', cta: 'तपाईं के गर्न सक्नुहुन्छ →' },
      es: { tag: 'Cierres', title: 'El plan de cierre de CLC, explicado', blurb: 'Qué edificios están en la lista, cuándo vota la junta y a quién escribir antes.', cta: 'Qué puedes hacer →' },
    },
    {
      href: 'https://rubbercityschools.org/board/',
      en: { tag: 'Board', title: 'How to speak at a school board meeting', blurb: "Sign-up rules, the time limit, and a template if you've never done it before.", cta: 'Read the guide →' },
      ne: { tag: 'बोर्ड', title: 'स्कुल बोर्ड बैठकमा कसरी बोल्ने', blurb: 'दर्ता गर्ने नियम, समय सीमा, र पहिलो पटकका लागि नमुना।', cta: 'गाइड पढ्नुहोस् →' },
      es: { tag: 'Junta', title: 'Cómo hablar en una reunión de la junta escolar', blurb: 'Reglas para inscribirte, el límite de tiempo y una plantilla si nunca lo has hecho.', cta: 'Lee la guía →' },
    },
    {
      href: '#free',
      en: { tag: 'Break', title: 'Winter break: free meals + warm places', blurb: "Where kids eat free while school's out, and indoor spots that cost nothing.", cta: 'See the list →' },
      ne: { tag: 'बिदा', title: 'जाडो बिदा: निःशुल्क खाना र न्यानो ठाउँहरू', blurb: 'स्कुल बन्द हुँदा बच्चाहरूले कहाँ निःशुल्क खान पाउँछन्, र पैसा नलाग्ने भित्री ठाउँहरू।', cta: 'सूची हेर्नुहोस् →' },
      es: { tag: 'Vacaciones', title: 'Vacaciones de invierno: comidas gratis y lugares cálidos', blurb: 'Dónde comen gratis los niños mientras no hay clases, y lugares bajo techo que no cuestan nada.', cta: 'Ver la lista →' },
    },
  ],
  deadlinesTitle: { en: "Don't miss it", ne: 'नछुटाउनुहोस्', es: 'Que no se te pase' } as L,
  calendarButton: { en: 'Add every deadline to my phone', ne: 'सबै म्याद मेरो फोनमा थप्नुहोस्', es: 'Agrega todas las fechas a mi teléfono' } as L,
  freeTitle: { en: 'Free this weekend', ne: 'यो सप्ताहन्त निःशुल्क', es: 'Gratis este fin de semana' } as L,
  freeItems: {
    en: ['Storytime · North Hill Branch Library · [TIME]', 'Open swim · [REC CENTER] · [TIME]', 'Free family day · [VENUE] · [TIME]'],
    ne: ['कथा वाचन · नर्थ हिल शाखा पुस्तकालय · [समय]', 'खुला पौडी · [रिक सेन्टर] · [समय]', 'निःशुल्क पारिवारिक दिन · [स्थान] · [समय]'],
    es: ['Hora del cuento · Biblioteca North Hill · [HORA]', 'Natación libre · [CENTRO RECREATIVO] · [HORA]', 'Día familiar gratis · [LUGAR] · [HORA]'],
  } as L<string[]>,
  freeLink: { en: 'All free stuff by neighborhood →', ne: 'छिमेक अनुसार सबै निःशुल्क कुराहरू →', es: 'Todo lo gratis por vecindario →' } as L,
  guidesTitle: { en: 'Guides that actually help', ne: 'साँच्चै काम लाग्ने गाइडहरू', es: 'Guías que de verdad ayudan' } as L,
  guidesSub: {
    en: 'The big ones come in English, नेपाली and Español.',
    ne: 'मुख्य गाइडहरू English, नेपाली र Español मा उपलब्ध छन्।',
    es: 'Las más importantes vienen en English, नेपाली y Español.',
  } as L,
  guides: [
    { langs: 'EN · NE · ES', en: 'Enrolling + school choice', ne: 'भर्ना र स्कुल छनोट', es: 'Inscripción y elección de escuela' },
    { langs: 'EN · NE · ES', en: 'Your IEP + 504 rights', ne: 'तपाईंको IEP र 504 अधिकार', es: 'Tus derechos IEP y 504' },
    { langs: 'EN · NE · ES', en: 'Free school meals', ne: 'निःशुल्क स्कुल खाना', es: 'Comidas escolares gratis' },
    { langs: 'EN · NE · ES', en: 'Snow days + closures', ne: 'हिउँ परेका दिन र स्कुल बन्द', es: 'Días de nieve y cierres' },
    { langs: 'EN', en: 'Talking to the school board', ne: 'स्कुल बोर्डसँग कुरा गर्ने', es: 'Hablar con la junta escolar' },
    { langs: 'EN', en: 'Before + after care', ne: 'स्कुल अघि र पछिको हेरचाह', es: 'Cuidado antes y después de clases' },
  ],
  familiesTitle: { en: 'Every family. No exceptions.', ne: 'हरेक परिवार। कुनै अपवाद छैन।', es: 'Todas las familias. Sin excepciones.' } as L,
  familiesBody: {
    en: "Queer parents, single parents, grandparents raising grandkids, foster families, families new to Akron. There's a guide for you, written for you.",
    ne: 'LGBTQ+ अभिभावक, एकल अभिभावक, नातिनातिना हुर्काउने हजुरबा-हजुरआमा, फस्टर परिवार, एक्रनमा नयाँ आएका परिवार। तपाईंका लागि लेखिएको गाइड यहाँ छ।',
    es: 'Padres y madres LGBTQ+, familias monoparentales, abuelos criando a sus nietos, familias de acogida, familias recién llegadas a Akron. Hay una guía para ti, escrita para ti.',
  } as L,
  chips: {
    en: ['LGBTQ+ families', 'New to Akron', 'Grandparents', 'Single parents', 'Foster families'],
    ne: ['LGBTQ+ परिवार', 'एक्रनमा नयाँ', 'हजुरबा-हजुरआमा', 'एकल अभिभावक', 'फस्टर परिवार'],
    es: ['Familias LGBTQ+', 'Nuevos en Akron', 'Abuelos', 'Familias monoparentales', 'Familias de acogida'],
  } as L<string[]>,
  cta: {
    en: { text: 'Mad about the closures? Do something with it.', button: 'Act at Rubber City Schools →' },
    ne: { text: 'स्कुल बन्दको कुराले रिस उठेको छ? केही गर्नुहोस्।', button: 'Rubber City Schools मा कदम चाल्नुहोस् →' },
    es: { text: '¿Te enojan los cierres? Haz algo al respecto.', button: 'Actúa en Rubber City Schools →' },
  } as L<{ text: string; button: string }>,
};
