import type { Lang } from '../i18n';

// Homepage copy for every language. Translations are AI drafts pending community review.
type L<T = string> = Record<Lang, T>;

// Kit form per language (each language = its own form, so broadcasts can be segmented by form).
export const KIT_FORMS: Record<Lang, string> = {
  en: 'https://app.kit.com/forms/10328176/subscriptions',
  ne: 'https://app.kit.com/forms/10328183/subscriptions',
  es: 'https://app.kit.com/forms/10328191/subscriptions',
};

export const HOME = {
  meta: {
    title: {
      en: 'Rubber City Parents | For Akron parents: school news, deadlines, free stuff and help',
      ne: 'Rubber City Parents | एक्रनका अभिभावकका लागि: स्कुल समाचार, म्याद, निःशुल्क कुराहरू र सहयोग',
      es: 'Rubber City Parents | Para familias de Akron: escuelas, fechas, cosas gratis y ayuda',
    } as L,
    description: {
      en: 'A guide for Akron parents: plain-English school news, every deadline in one place, free things to do with kids, and help when you need it. In English, Nepali and Spanish.',
      ne: 'एक्रनका अभिभावकका लागि गाइड: सरल भाषामा स्कुलका समाचार, सबै म्याद एकै ठाउँमा, बच्चासँग गर्न सकिने निःशुल्क कुराहरू, र चाहिएको बेला सहयोग।',
      es: 'Una guía para familias de Akron: noticias escolares en lenguaje sencillo, todas las fechas límite en un solo lugar, cosas gratis para hacer con niños y ayuda cuando la necesitas.',
    } as L,
  },
  kicker: {
    en: 'For Akron parents and caregivers · Made in Akron',
    ne: 'एक्रनका अभिभावक र हेरचाहकर्ताहरूका लागि · एक्रनमा बनाइएको',
    es: 'Para madres, padres y cuidadores de Akron · Hecho en Akron',
  } as L,
  h1: {
    en: { before: 'Raising kids in ', hl: 'Akron', after: '? Start here.' },
    ne: { before: '', hl: 'एक्रनमा', after: ' बच्चा हुर्काउँदै हुनुहुन्छ? यहाँबाट सुरु गर्नुहोस्।' },
    es: { before: '¿Criando niños en ', hl: 'Akron', after: '? Empieza aquí.' },
  } as L<{ before: string; hl: string; after: string }>,
  sub: {
    en: 'School news in plain English, every deadline in one place, free things to do, and help when you need it. Weekly. No spin, no paywall.',
    ne: 'सरल भाषामा स्कुलका समाचार, सबै म्याद एकै ठाउँमा, निःशुल्क गर्न सकिने कुराहरू, र चाहिएको बेला सहयोग। हरेक हप्ता। कुनै पेवाल छैन।',
    es: 'Noticias escolares en lenguaje sencillo, todas las fechas límite en un solo lugar, cosas gratis para hacer y ayuda cuando la necesitas. Cada semana. Sin rodeos, sin muro de pago.',
  } as L,
  signup: {
    en: { title: 'Get the Sunday email', sub: 'One email a week. English, नेपाली or Español.', label: 'Your email', button: 'Sign me up' },
    ne: { title: 'आइतबारको इमेल पाउनुहोस्', sub: 'हप्तामा एउटा इमेल। English, नेपाली वा Español।', label: 'तपाईंको इमेल', button: 'साइन अप गर्नुहोस्' },
    es: { title: 'Recibe el correo del domingo', sub: 'Un correo a la semana. English, नेपाली o Español.', label: 'Tu correo electrónico', button: 'Suscribirme' },
  } as L<{ title: string; sub: string; label: string; button: string }>,
  thisWeekTitle: { en: 'This week in Akron', ne: 'यो हप्ता एक्रनमा', es: 'Esta semana en Akron' } as L,
  stories: [
    {
      href: 'https://signalakron.org/akron-public-schools-treasurer-wayne-bowers-discusses-state-performance-audit/',
      local: false,
      en: { tag: 'Schools', title: 'State audit is out. The board may wait a year on closures.', blurb: "Ohio's audit of APS suggests closing at least three buildings and cutting 78 teaching jobs. At a Dec. 16 meeting, a board member asked what a one-year delay would cost while Columbus works out school funding. No vote is set.", cta: 'Read the story →' },
      ne: { tag: 'स्कुल', title: 'राज्यको अडिट आयो। बोर्डले स्कुल बन्द गर्ने निर्णय एक वर्ष पछाडि सार्न सक्छ।', blurb: 'APS को राज्य अडिटले कम्तीमा तीन भवन बन्द गर्न र 78 शिक्षण पद कटौती गर्न सुझाव दिएको छ। डिसेम्बर 16 को बैठकमा एक बोर्ड सदस्यले कोलम्बसमा स्कुल बजेट टुंगो लाग्दासम्म एक वर्ष ढिलाइ गर्दा कति खर्च हुन्छ भनेर सोधे। मतदानको मिति तय भएको छैन।', cta: 'समाचार पढ्नुहोस् (अंग्रेजीमा) →' },
      es: { tag: 'Escuelas', title: 'Salió la auditoría estatal. La junta podría esperar un año para los cierres.', blurb: 'La auditoría de Ohio sugiere cerrar al menos tres edificios y recortar 78 puestos de enseñanza. En la reunión del 16 de dic., un miembro pidió calcular el costo de esperar un año mientras Columbus define el financiamiento escolar. No hay fecha de votación.', cta: 'Leer la noticia (en inglés) →' },
    },
    {
      href: 'https://rubbercityschools.org/closures/',
      local: false,
      en: { tag: 'Closures', title: 'Next board meeting: Monday, Dec. 21', blurb: 'Six schools in five buildings are on the closure list. The board meets at 5:30 p.m. at 10 N. Main St., or watch on YouTube. Here\'s the plan and who to write.', cta: 'What you can do →' },
      ne: { tag: 'बन्द', title: 'अर्को बोर्ड बैठक: सोमबार, डिसेम्बर 21', blurb: 'पाँच भवनका छवटा स्कुल बन्द गर्ने सूचीमा छन्। बोर्ड बेलुका 5:30 मा 10 N. Main St. मा बस्छ, वा YouTube मा हेर्नुहोस्। योजना र कसलाई लेख्ने यहाँ छ।', cta: 'तपाईं के गर्न सक्नुहुन्छ →' },
      es: { tag: 'Cierres', title: 'Próxima reunión de la junta: lunes 21 de dic.', blurb: 'Seis escuelas en cinco edificios están en la lista de cierres. La junta se reúne a las 5:30 p.m. en 10 N. Main St., o mírala en YouTube. Aquí está el plan y a quién escribir.', cta: 'Qué puedes hacer →' },
    },
    {
      href: '/calendar/',
      local: true,
      en: { tag: 'Break', title: 'Winter break: Dec. 21 to Jan. 1', blurb: 'No school for two weeks. Here are all the other days off this year too, ready to add to your phone.', cta: 'See every day off →' },
      ne: { tag: 'बिदा', title: 'जाडो बिदा: डिसेम्बर 21 देखि जनवरी 1', blurb: 'दुई हप्ता स्कुल बिदा। यो वर्षका अरू सबै बिदा पनि यहाँ छन्, फोनमा थप्न तयार।', cta: 'सबै बिदा हेर्नुहोस् →' },
      es: { tag: 'Vacaciones', title: 'Vacaciones de invierno: 21 de dic. al 1 de ene.', blurb: 'Dos semanas sin clases. Aquí están también todos los demás días libres del año, listos para tu teléfono.', cta: 'Ver todos los días sin clases →' },
    },
  ],
  deadlinesTitle: { en: "Don't miss it", ne: 'नछुटाउनुहोस्', es: 'Que no se te pase' } as L,
  calendarButton: { en: 'Add every deadline to my phone', ne: 'सबै म्याद मेरो फोनमा थप्नुहोस्', es: 'Agrega todas las fechas a mi teléfono' } as L,
  freeTitle: { en: 'Always free in Akron', ne: 'एक्रनमा सधैं निःशुल्क', es: 'Siempre gratis en Akron' } as L,
  freeItems: {
    en: ['Library storytimes · every branch', 'Akron Art Museum · free Thursdays, kids 17 and under always free', 'Metro Parks nature centers · always free', 'Zoo · $5 a person with EBT or WIC'],
    ne: ['पुस्तकालयमा कथा वाचन · हरेक शाखामा', 'Akron Art Museum · बिहिबार निःशुल्क, 17 वर्षमुनि सधैं निःशुल्क', 'मेट्रो पार्कका प्रकृति केन्द्र · सधैं निःशुल्क', 'चिडियाखाना · EBT वा WIC ले प्रतिव्यक्ति $5'],
    es: ['Cuentos en la biblioteca · en todas las sucursales', 'Akron Art Museum · jueves gratis, menores de 18 siempre gratis', 'Centros de naturaleza de Metro Parks · siempre gratis', 'Zoológico · $5 por persona con EBT o WIC'],
  } as L<string[]>,
  freeLink: { en: 'All the free stuff →', ne: 'सबै निःशुल्क कुराहरू →', es: 'Todo lo gratis →' } as L,
  eventsLink: { en: 'This month, day by day →', ne: 'यो महिना, दिनदिनै →', es: 'Este mes, día por día →' } as L,
  guidesTitle: { en: 'Guides that actually help', ne: 'साँच्चै काम लाग्ने गाइडहरू', es: 'Guías que de verdad ayudan' } as L,
  guidesSub: {
    en: 'The big ones come in English, नेपाली and Español.',
    ne: 'मुख्य गाइडहरू English, नेपाली र Español मा उपलब्ध छन्।',
    es: 'Las más importantes vienen en English, नेपाली y Español.',
  } as L,
  guidesAll: { en: 'See every guide →', ne: 'सबै गाइड हेर्नुहोस् →', es: 'Ver todas las guías →' } as L,
  guides: [
    { href: '/calendar/', langs: 'EN · NE · ES', en: 'School calendar + days off', ne: 'स्कुल क्यालेन्डर र बिदा', es: 'Calendario escolar y días libres' },
    { href: '/enrollment/', langs: 'EN · NE · ES', en: 'Enrolling + school choice', ne: 'भर्ना र स्कुल छनोट', es: 'Inscripción y elección de escuela' },
    { href: '/snow-days/', langs: 'EN · NE · ES', en: 'Snow days + closings', ne: 'हिउँ परेका दिन र स्कुल बन्द', es: 'Días de nieve y cierres' },
    { href: '/school-meals/', langs: 'EN · NE · ES', en: 'Free school meals', ne: 'निःशुल्क स्कुल खाना', es: 'Comidas escolares gratis' },
    { href: '/food-help/', langs: 'EN · NE · ES', en: 'WIC, SNAP + food pantries', ne: 'WIC, SNAP र खाद्य भण्डार', es: 'WIC, SNAP y despensas' },
    { href: '/childcare/', langs: 'EN · NE · ES', en: 'Childcare + free preschool', ne: 'बाल हेरचाह र निःशुल्क प्रिस्कुल', es: 'Cuidado infantil y preescolar gratis' },
    { href: '/free-things-to-do/', langs: 'EN · NE · ES', en: 'Free things to do with kids', ne: 'बच्चासँग निःशुल्क गतिविधि', es: 'Cosas gratis con niños' },
    { href: '/summer-camps/', langs: 'EN · NE · ES', en: 'Summer camps 2027', ne: 'गर्मी क्याम्प 2027', es: 'Campamentos de verano 2027' },
    { href: '/iep-504/', langs: 'EN · NE · ES', en: 'Your IEP + 504 rights', ne: 'तपाईंको IEP र 504 अधिकार', es: 'Tus derechos IEP y 504' },
    { href: '/school-board/', langs: 'EN · NE · ES', en: 'Talking to the school board', ne: 'स्कुल बोर्डसँग कुरा गर्ने', es: 'Hablar con la junta escolar' },
  ],
  soon: { en: 'Coming soon', ne: 'छिट्टै आउँदैछ', es: 'Muy pronto' } as L,
  familiesTitle: { en: 'Every family. No exceptions.', ne: 'हरेक परिवार। कुनै अपवाद छैन।', es: 'Todas las familias. Sin excepciones.' } as L,
  familiesBody: {
    en: "Queer parents, single parents, relatives and other caregivers raising kids, foster families, families new to Akron. There's a guide for you, written for you.",
    ne: 'LGBTQ+ अभिभावक, एकल अभिभावक, बच्चा हुर्काउने आफन्त र अन्य हेरचाहकर्ता, फस्टर परिवार, एक्रनमा नयाँ आएका परिवार। तपाईंका लागि लेखिएको गाइड यहाँ छ।',
    es: 'Padres y madres LGBTQ+, familias monoparentales, familiares y otros cuidadores criando niños, familias de acogida, familias recién llegadas a Akron. Hay una guía para ti, escrita para ti.',
  } as L,
  familiesAll: { en: 'All family guides →', ne: 'सबै पारिवारिक गाइड →', es: 'Todas las guías para familias →' } as L,
  chips: {
    en: ['LGBTQ+ families', 'New to Akron', 'Caregivers', 'Single parents', 'Foster families'],
    ne: ['LGBTQ+ परिवार', 'एक्रनमा नयाँ', 'हेरचाहकर्ता', 'एकल अभिभावक', 'फस्टर परिवार'],
    es: ['Familias LGBTQ+', 'Nuevos en Akron', 'Cuidadores', 'Familias monoparentales', 'Familias de acogida'],
  } as L<string[]>,
  cta: {
    en: { text: 'Want to speak up about Akron schools?', button: 'Go to Rubber City Schools →' },
    ne: { text: 'एक्रनका स्कुलबारे आवाज उठाउन चाहनुहुन्छ?', button: 'Rubber City Schools मा जानुहोस् →' },
    es: { text: '¿Quieres alzar la voz sobre las escuelas de Akron?', button: 'Ir a Rubber City Schools →' },
  } as L<{ text: string; button: string }>,
};
