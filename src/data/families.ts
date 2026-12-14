import type { Lang } from '../i18n';
import type { Section } from '../components/Sections.astro';

// Family guides at /families/<slug>/. Checked 2026-12-13.
export interface FamilyGuide {
  slug: string;
  chip: Record<Lang, string>;
  blurb: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  h1: Record<Lang, string>;
  sections: Record<Lang, Section[]>;
  sources: { label: string; href: string }[];
}

const L = {
  childcare: '/childcare/', food: '/food-help/', enroll: '/enrollment/', iep: '/iep-504/', free: '/free-things-to-do/',
  ohioBenefits: 'https://ssp.benefits.ohio.gov/',
  legalAid: 'https://www.communitylegalaid.org/',
  ohioKan: 'https://ohiokan.ohio.gov/',
  sccsKinship: 'https://www.summitkids.org/child-services/kinship-care/kinship-care-resources/',
  sccsFoster: 'https://foster.summitkids.org/',
  caretaker: 'https://www.supremecourt.ohio.gov/docs/JCS/CFC/DRForms/caretakerAuthAff.pdf',
  csea: 'https://prosecutor.summitoh.net/division/Child-Support-Enforcement-Agency.html',
  eitc: 'https://www.ca-akron.org/earned-income-tax-credit',
  rise: 'https://akronschools.com/departments/student_support_and_security/help_for_homeless_students__project_rise/',
  iia: 'https://www.iiakron.org/',
  asia: 'https://www.asiaohio.org/',
  interpreters: 'https://education.ohio.gov/Topics/Student-Supports/English-Learners/AOEL/Family-Roadmap/Using-Interpreters',
  canapi: 'https://www.canapi.org/',
  pflag: 'https://pflag.org/find-a-chapter/',
  trevor: 'https://www.thetrevorproject.org/',
  equalityOhio: 'https://equalityohio.org/',
  fosterEd: 'https://education.ohio.gov/Topics/Student-Supports/Foster-Care',
};

export const FAMILY_GUIDES: FamilyGuide[] = [
  // ───────────────────────── LGBTQ+ families
  {
    slug: 'lgbtq',
    chip: { en: 'LGBTQ+ families', ne: 'LGBTQ+ परिवार', es: 'Familias LGBTQ+' },
    blurb: {
      en: 'Queer parents and parents of queer kids: where to find community, health care and backup in Akron.',
      ne: 'LGBTQ+ अभिभावक र LGBTQ+ बच्चाका अभिभावक: एक्रनमा समुदाय, स्वास्थ्य सेवा र सहयोग कहाँ पाउने।',
      es: 'Madres y padres LGBTQ+ y familias de niños LGBTQ+: dónde encontrar comunidad, salud y apoyo en Akron.',
    },
    title: {
      en: 'LGBTQ+ families in Akron: community, health care and support',
      ne: 'एक्रनमा LGBTQ+ परिवार: समुदाय, स्वास्थ्य सेवा र सहयोग',
      es: 'Familias LGBTQ+ en Akron: comunidad, salud y apoyo',
    },
    description: {
      en: 'A guide for LGBTQ+ parents and parents of LGBTQ+ kids in Akron: CANAPI, PFLAG, the Summa Pride Clinic, school tips and 24/7 crisis lines.',
      ne: 'एक्रनका LGBTQ+ अभिभावक र LGBTQ+ बच्चाका अभिभावकका लागि गाइड: CANAPI, PFLAG, Summa Pride Clinic, स्कुलसम्बन्धी सुझाव र 24 घण्टे सहायता लाइन।',
      es: 'Guía para madres y padres LGBTQ+ y familias de niños LGBTQ+ en Akron: CANAPI, PFLAG, la Summa Pride Clinic, consejos para la escuela y líneas de ayuda 24/7.',
    },
    h1: { en: 'LGBTQ+ families in Akron', ne: 'एक्रनमा LGBTQ+ परिवार', es: 'Familias LGBTQ+ en Akron' },
    sections: {
      en: [
        { h: 'You belong here', p: ["Two moms, two dads, a trans parent, a kid who just came out: Akron has people and places for your family. Here's where to start."] },
        {
          h: 'Community and support',
          places: [
            { name: 'CANAPI (Akron Pride Initiative)', detail: "Akron's LGBTQ+ nonprofit. Housing help, a food pantry, HIV testing, support groups, and the folks behind Akron Pride. 759 W. Market St. · 330-252-1559." },
            { name: 'PFLAG', detail: 'Peer support groups for parents and family members of LGBTQ+ people. Find the closest chapter on their site.' },
            { name: 'Akron Pride Festival', detail: 'The big summer celebration, with family-friendly space. Watch CANAPI for dates.' },
          ],
          links: [{ label: 'CANAPI', href: L.canapi }, { label: 'Find a PFLAG chapter', href: L.pflag }],
        },
        {
          h: 'Health care',
          places: [
            { name: 'Summa Health Pride Clinic', detail: 'Primary care for LGBTQ+ adults. 1260 Independence Ave. (North Hill) · appointments 866-927-0632.' },
            { name: "Akron Children's Center for Gender Affirming Medicine", detail: 'Care for young people through age 24, including therapy support and well visits. Ohio law and federal rules limit some treatments for patients under 18, so call and ask what they can offer. 215 W. Bowery St. · 330-543-8538.' },
          ],
        },
        {
          h: 'At school',
          items: [
            'Make sure both parents are listed in your kid\'s school records and in Home Access Center, so both of you get calls and can pick up.',
            'If your kid is being bullied, write it down with dates and email the principal. Keep copies.',
            "Ohio's rules for LGBTQ+ students have changed in the last few years. Equality Ohio tracks what's current and has a legal help line.",
          ],
          links: [{ label: 'Equality Ohio', href: L.equalityOhio }],
        },
        {
          h: 'If your kid is struggling right now',
          callout: 'The Trevor Project: call 1-866-488-7386 or text START to 678-678, any time. It\'s free and for LGBTQ+ young people. You can also call or text 988.',
          links: [{ label: 'The Trevor Project', href: L.trevor }],
        },
      ],
      ne: [
        { h: 'तपाईं यहाँकै हुनुहुन्छ', p: ['दुई आमा, दुई बुबा, ट्रान्स अभिभावक, वा भर्खरै आफ्नो पहिचान खुलाएको बच्चा: एक्रनमा तपाईंको परिवारका लागि मानिस र ठाउँहरू छन्। यहाँबाट सुरु गर्नुहोस्।'] },
        {
          h: 'समुदाय र सहयोग',
          places: [
            { name: 'CANAPI (Akron Pride Initiative)', detail: 'एक्रनको LGBTQ+ गैरनाफामूलक संस्था। आवास सहयोग, खाद्य भण्डार, HIV जाँच, सहयोग समूह, र Akron Pride चलाउने टोली। 759 W. Market St. · 330-252-1559।' },
            { name: 'PFLAG', detail: 'LGBTQ+ व्यक्तिका अभिभावक र परिवारका लागि सहयोग समूह। तिनको वेबसाइटमा नजिकको शाखा खोज्नुहोस्।' },
            { name: 'Akron Pride Festival', detail: 'गर्मीको ठूलो उत्सव, परिवारमैत्री ठाउँसहित। मितिका लागि CANAPI हेर्नुहोस्।' },
          ],
          links: [{ label: 'CANAPI', href: L.canapi }, { label: 'PFLAG शाखा खोज्नुहोस्', href: L.pflag }],
        },
        {
          h: 'स्वास्थ्य सेवा',
          places: [
            { name: 'Summa Health Pride Clinic', detail: 'LGBTQ+ वयस्कका लागि प्राथमिक उपचार। 1260 Independence Ave. (North Hill) · अपोइन्टमेन्ट 866-927-0632।' },
            { name: "Akron Children's Center for Gender Affirming Medicine", detail: '24 वर्षसम्मका युवाका लागि उपचार, परामर्श सहयोग र नियमित जाँचसहित। ओहायो कानुन र संघीय नियमले 18 वर्षमुनिका बिरामीका लागि केही उपचार सीमित गर्छन्, त्यसैले के उपलब्ध छ भनेर फोन गरेर सोध्नुहोस्। 215 W. Bowery St. · 330-543-8538।' },
          ],
        },
        {
          h: 'स्कुलमा',
          items: [
            'दुवै अभिभावकको नाम बच्चाको स्कुल रेकर्ड र Home Access Center मा राख्नुहोस्, ताकि दुवैलाई फोन आओस् र दुवैले बच्चा लिन सकून्।',
            'बच्चालाई हेप्ने (बुलिङ) भइरहेको छ भने मितिसहित लेख्नुहोस् र प्रधानाध्यापकलाई इमेल गर्नुहोस्। प्रति राख्नुहोस्।',
            'LGBTQ+ विद्यार्थीसम्बन्धी ओहायोका नियम पछिल्ला केही वर्षमा बदलिएका छन्। Equality Ohio ले ताजा जानकारी राख्छ र कानुनी सहायता लाइन छ।',
          ],
          links: [{ label: 'Equality Ohio', href: L.equalityOhio }],
        },
        {
          h: 'तपाईंको बच्चा अहिले संघर्ष गरिरहेको छ भने',
          callout: 'The Trevor Project: जुनसुकै बेला 1-866-488-7386 मा फोन गर्नुहोस् वा 678-678 मा START लेखेर पठाउनुहोस्। LGBTQ+ युवाका लागि निःशुल्क। 988 मा फोन वा म्यासेज पनि गर्न सकिन्छ।',
          links: [{ label: 'The Trevor Project', href: L.trevor }],
        },
      ],
      es: [
        { h: 'Aquí perteneces', p: ['Dos mamás, dos papás, una madre o padre trans, un hijo que acaba de salir del clóset: Akron tiene gente y lugares para tu familia. Empieza aquí.'] },
        {
          h: 'Comunidad y apoyo',
          places: [
            { name: 'CANAPI (Akron Pride Initiative)', detail: 'La organización LGBTQ+ de Akron. Ayuda con vivienda, despensa de comida, pruebas de VIH, grupos de apoyo, y el equipo detrás de Akron Pride. 759 W. Market St. · 330-252-1559.' },
            { name: 'PFLAG', detail: 'Grupos de apoyo para madres, padres y familiares de personas LGBTQ+. Busca el capítulo más cercano en su sitio.' },
            { name: 'Akron Pride Festival', detail: 'La gran celebración de verano, con espacio para familias. Revisa CANAPI para las fechas.' },
          ],
          links: [{ label: 'CANAPI', href: L.canapi }, { label: 'Buscar un capítulo de PFLAG', href: L.pflag }],
        },
        {
          h: 'Salud',
          places: [
            { name: 'Summa Health Pride Clinic', detail: 'Atención primaria para adultos LGBTQ+. 1260 Independence Ave. (North Hill) · citas 866-927-0632.' },
            { name: "Akron Children's Center for Gender Affirming Medicine", detail: 'Atención para jóvenes hasta los 24 años, incluido apoyo de terapia y chequeos. La ley de Ohio y normas federales limitan algunos tratamientos para menores de 18, así que llama y pregunta qué pueden ofrecer. 215 W. Bowery St. · 330-543-8538.' },
          ],
        },
        {
          h: 'En la escuela',
          items: [
            'Asegúrate de que ambos padres aparezcan en los registros escolares y en Home Access Center, para que los dos reciban llamadas y puedan recoger a su hijo.',
            'Si molestan a tu hijo, anótalo con fechas y escribe al director. Guarda copias.',
            'Las reglas de Ohio para estudiantes LGBTQ+ han cambiado en los últimos años. Equality Ohio sigue lo que está vigente y tiene una línea de ayuda legal.',
          ],
          links: [{ label: 'Equality Ohio', href: L.equalityOhio }],
        },
        {
          h: 'Si tu hijo está pasando un mal momento',
          callout: 'The Trevor Project: llama al 1-866-488-7386 o envía START al 678-678, a cualquier hora. Es gratis y para jóvenes LGBTQ+. También puedes llamar o escribir al 988.',
          links: [{ label: 'The Trevor Project', href: L.trevor }],
        },
      ],
    },
    sources: [
      { label: 'CANAPI', href: L.canapi },
      { label: 'Summa Health Pride Clinic resource sheet', href: 'https://www.summahealth.org/-/media/project/summahealth/website/page-content/pride-clinic/prd-21-55298_pride-clinic-resources_one-sheeter_2.pdf' },
      { label: 'Kent State LGBTQ+ Center: resources near campus', href: 'https://www.kent.edu/node/941592' },
      { label: 'The Trevor Project', href: L.trevor },
    ],
  },

  // ───────────────────────── New to Akron
  {
    slug: 'new-to-akron',
    chip: { en: 'New to Akron', ne: 'एक्रनमा नयाँ', es: 'Nuevos en Akron' },
    blurb: {
      en: "Just moved here, from across town or across the world? Here's your first-month list.",
      ne: 'भर्खरै सरेर आउनुभयो, सहरको अर्को कुनाबाट होस् वा अर्को देशबाट? पहिलो महिनाको सूची यहाँ छ।',
      es: '¿Recién llegados, del otro lado de la ciudad o del otro lado del mundo? Aquí está tu lista del primer mes.',
    },
    title: {
      en: 'New to Akron with kids: school, health, food and community',
      ne: 'बच्चासहित एक्रनमा नयाँ: स्कुल, स्वास्थ्य, खाना र समुदाय',
      es: 'Nuevos en Akron con niños: escuela, salud, comida y comunidad',
    },
    description: {
      en: 'A first-month checklist for families new to Akron, including immigrant and refugee families: enrolling in APS, free interpreters, the International Institute, ASIA Inc. and more.',
      ne: 'एक्रनमा नयाँ आएका परिवार, आप्रवासी र शरणार्थी परिवारसहित, का लागि पहिलो महिनाको सूची: APS मा भर्ना, निःशुल्क दोभाषे, International Institute, ASIA Inc. र अरू।',
      es: 'Lista del primer mes para familias nuevas en Akron, incluidas familias inmigrantes y refugiadas: inscripción en APS, intérpretes gratis, el International Institute, ASIA Inc. y más.',
    },
    h1: { en: 'New to Akron? Welcome.', ne: 'एक्रनमा नयाँ? स्वागत छ।', es: '¿Nuevos en Akron? Bienvenidos.' },
    sections: {
      en: [
        {
          h: 'Your first-month checklist',
          items: [
            'Enroll your kids in school. Akron Public Schools helps new families at the Engagement Center: 330-761-2810 or enrollment@apslearns.org.',
            'Get everyone a library card. It\'s free, and kids get storytimes, homework help and a quiet place to be.',
            'Find a doctor and see if your kids qualify for Medicaid through Ohio Benefits.',
            'Kids under 5 or someone pregnant? Sign up for WIC.',
            'Save 211. It\'s a free 24/7 line that connects you to help with food, housing, bills and more.',
          ],
          links: [{ label: 'Our APS enrollment guide', href: L.enroll }, { label: 'Food help and WIC', href: L.food }],
        },
        {
          h: "If your family doesn't speak English at home",
          items: [
            'Schools in Ohio have to give you an interpreter and translations for free if you ask. Ask for one before every meeting.',
            'APS has an English learner program and staff who speak many of the languages spoken in Akron.',
            'You never have to use your child as your interpreter at school.',
          ],
          links: [{ label: 'Ohio: using interpreters with schools', href: L.interpreters }],
        },
        {
          h: 'Help for immigrant and refugee families',
          places: [
            { name: 'International Institute of Akron', detail: 'Serving Akron\'s immigrants and refugees since 1916: English classes, job help, interpreting and low-cost immigration legal help. 530 S. Main St., Suite 1762 (Canal Place). 330-376-5106.' },
            { name: 'ASIA Inc. (Asian Services in Action)', detail: 'Health care, interpreting, classes and social services for Asian American, Pacific Islander, immigrant and refugee families. 330-535-3263.' },
            { name: 'Bhutanese Community Association of Akron', detail: 'Community connections for Akron\'s Nepali-speaking Bhutanese families, based on North Main Street in North Hill.' },
          ],
          links: [{ label: 'International Institute', href: L.iia }, { label: 'ASIA Inc.', href: L.asia }],
        },
        {
          h: 'Get to know the city',
          p: ["The fastest way to feel at home is to get out. Library storytimes, Metro Parks and the Art Museum's free Thursdays are all free, and they're where you'll meet other parents."],
          links: [{ label: 'Free things to do', href: L.free }],
        },
      ],
      ne: [
        {
          h: 'पहिलो महिनाको सूची',
          items: [
            'बच्चालाई स्कुलमा भर्ना गर्नुहोस्। एक्रन पब्लिक स्कुलको Engagement Center ले नयाँ परिवारलाई सहयोग गर्छ: 330-761-2810 वा enrollment@apslearns.org।',
            'सबैको पुस्तकालय कार्ड बनाउनुहोस्। निःशुल्क छ, र बच्चाले कथा वाचन, गृहकार्य सहयोग र शान्त ठाउँ पाउँछन्।',
            'डाक्टर खोज्नुहोस्, र Ohio Benefits मार्फत बच्चा Medicaid का लागि योग्य छन् कि हेर्नुहोस्।',
            '5 वर्षमुनिको बच्चा वा गर्भवती कोही छ? WIC मा दर्ता गर्नुहोस्।',
            '211 सेभ गर्नुहोस्। खाना, आवास, बिल र अरू सहयोगसँग जोड्ने निःशुल्क 24 घण्टे लाइन हो।',
          ],
          links: [{ label: 'हाम्रो APS भर्ना गाइड', href: L.enroll }, { label: 'खाद्य सहयोग र WIC', href: L.food }],
        },
        {
          h: 'घरमा अङ्ग्रेजी बोलिँदैन भने',
          items: [
            'तपाईंले मागेमा ओहायोका स्कुलले निःशुल्क दोभाषे र अनुवाद दिनुपर्छ। हरेक बैठकअघि माग्नुहोस्।',
            'APS मा अङ्ग्रेजी सिक्ने विद्यार्थीका लागि कार्यक्रम छ, र एक्रनमा बोलिने धेरै भाषा बोल्ने कर्मचारी छन्।',
            'स्कुलमा आफ्नो बच्चालाई दोभाषे बनाउनु पर्दैन।',
          ],
          links: [{ label: 'ओहायो: स्कुलसँग दोभाषे प्रयोग', href: L.interpreters }],
        },
        {
          h: 'आप्रवासी र शरणार्थी परिवारका लागि सहयोग',
          places: [
            { name: 'International Institute of Akron', detail: 'सन् 1916 देखि एक्रनका आप्रवासी र शरणार्थीको सेवामा: अङ्ग्रेजी कक्षा, रोजगार सहयोग, दोभाषे र सस्तो अध्यागमन कानुनी सहयोग। 530 S. Main St., Suite 1762 (Canal Place)। 330-376-5106।' },
            { name: 'ASIA Inc. (Asian Services in Action)', detail: 'एसियाली अमेरिकी, प्रशान्त टापुवासी, आप्रवासी र शरणार्थी परिवारका लागि स्वास्थ्य सेवा, दोभाषे, कक्षा र सामाजिक सेवा। 330-535-3263।' },
            { name: 'Bhutanese Community Association of Akron', detail: 'एक्रनका नेपालीभाषी भुटानी परिवारका लागि सामुदायिक सम्बन्ध, North Hill को North Main Street मा।' },
          ],
          links: [{ label: 'International Institute', href: L.iia }, { label: 'ASIA Inc.', href: L.asia }],
        },
        {
          h: 'सहर चिन्नुहोस्',
          p: ['घरजस्तो महसुस गर्ने सबैभन्दा छिटो तरिका बाहिर निस्कनु हो। पुस्तकालयको कथा वाचन, मेट्रो पार्क र Art Museum को बिहिबार निःशुल्क छन्, र त्यहीँ अरू अभिभावकसँग भेट हुन्छ।'],
          links: [{ label: 'निःशुल्क गतिविधि', href: L.free }],
        },
      ],
      es: [
        {
          h: 'Tu lista del primer mes',
          items: [
            'Inscribe a tus hijos en la escuela. Akron Public Schools ayuda a familias nuevas en el Engagement Center: 330-761-2810 o enrollment@apslearns.org.',
            'Saquen todos su tarjeta de la biblioteca. Es gratis, y los niños tienen cuentos, ayuda con la tarea y un lugar tranquilo.',
            'Busca un doctor y revisa si tus hijos califican para Medicaid en Ohio Benefits.',
            '¿Niños menores de 5 o alguien embarazada? Inscríbete en WIC.',
            'Guarda el 211. Es una línea gratis 24/7 que te conecta con ayuda para comida, vivienda, cuentas y más.',
          ],
          links: [{ label: 'Nuestra guía de inscripción', href: L.enroll }, { label: 'Ayuda con comida y WIC', href: L.food }],
        },
        {
          h: 'Si en casa no hablan inglés',
          items: [
            'Las escuelas de Ohio tienen que darte un intérprete y traducciones gratis si lo pides. Pídelo antes de cada reunión.',
            'APS tiene un programa para estudiantes de inglés y personal que habla muchos de los idiomas de Akron.',
            'Nunca tienes que usar a tu hijo como intérprete en la escuela.',
          ],
          links: [{ label: 'Ohio: intérpretes en la escuela', href: L.interpreters }],
        },
        {
          h: 'Ayuda para familias inmigrantes y refugiadas',
          places: [
            { name: 'International Institute of Akron', detail: 'Al servicio de inmigrantes y refugiados de Akron desde 1916: clases de inglés, ayuda con empleo, intérpretes y ayuda legal migratoria de bajo costo. 530 S. Main St., Suite 1762 (Canal Place). 330-376-5106.' },
            { name: 'ASIA Inc. (Asian Services in Action)', detail: 'Salud, intérpretes, clases y servicios sociales para familias asiático-americanas, de las islas del Pacífico, inmigrantes y refugiadas. 330-535-3263.' },
            { name: 'Bhutanese Community Association of Akron', detail: 'Conexión comunitaria para las familias butanesas de habla nepalí de Akron, en North Main Street en North Hill.' },
          ],
          links: [{ label: 'International Institute', href: L.iia }, { label: 'ASIA Inc.', href: L.asia }],
        },
        {
          h: 'Conoce la ciudad',
          p: ['La forma más rápida de sentirte en casa es salir. Los cuentos en la biblioteca, Metro Parks y los jueves gratis del Art Museum son gratis, y ahí conocerás a otras familias.'],
          links: [{ label: 'Cosas gratis para hacer', href: L.free }],
        },
      ],
    },
    sources: [
      { label: 'Ohio Department of Education and Workforce: Using interpreters with schools', href: L.interpreters },
      { label: 'International Institute of Akron', href: L.iia },
      { label: 'ASIA Inc.', href: L.asia },
      { label: 'University of Akron: Akron community groups', href: 'https://uakron.edu/international/current-students/groups' },
    ],
  },

  // ───────────────────────── Caregivers (relatives and kinship)
  {
    slug: 'caregivers',
    chip: { en: 'Caregivers', ne: 'हेरचाहकर्ता', es: 'Cuidadores' },
    blurb: {
      en: 'Grandparents, aunts, uncles, older siblings and friends raising kids: the paperwork, the money and the help.',
      ne: 'बच्चा हुर्काउने हजुरबुबा-हजुरआमा, काका-काकी, दाजुदिदी र साथीहरू: कागजपत्र, आर्थिक सहयोग र सहायता।',
      es: 'Abuelos, tíos, hermanos mayores y amigos criando niños: el papeleo, el dinero y la ayuda.',
    },
    title: {
      en: "Raising a relative's kids in Akron: kinship caregiver guide",
      ne: 'एक्रनमा आफन्तका बच्चा हुर्काउँदै: हेरचाहकर्ताका लागि गाइड',
      es: 'Criando a los hijos de un familiar en Akron: guía para cuidadores',
    },
    description: {
      en: 'For grandparents and other relatives raising kids in Akron: how to enroll them in school, money you may qualify for, OhioKAN navigators and Summit County kinship help.',
      ne: 'एक्रनमा बच्चा हुर्काउने हजुरबुबा-हजुरआमा र अन्य आफन्तका लागि: स्कुलमा कसरी भर्ना गर्ने, पाउन सकिने आर्थिक सहयोग, OhioKAN र समिट काउन्टीको सहयोग।',
      es: 'Para abuelos y otros familiares que crían niños en Akron: cómo inscribirlos en la escuela, apoyo económico al que puedes calificar, OhioKAN y ayuda del condado de Summit.',
    },
    h1: { en: 'Raising a relative\'s kids', ne: 'आफन्तका बच्चा हुर्काउँदै', es: 'Criando a los hijos de un familiar' },
    sections: {
      en: [
        { h: "You're not doing this alone", p: ["Grandparents, aunts, uncles, big brothers and sisters and family friends raise a lot of Akron's kids. There's real help for you, and most of it is free. Start with one phone call."] },
        {
          h: 'Call this first: OhioKAN',
          callout: 'OhioKAN is a free state helpline for kinship and adoptive families. A navigator will walk you through what you qualify for. 1-844-644-6526, Mon–Fri 8:30 a.m.–6:30 p.m.',
          links: [{ label: 'OhioKAN', href: L.ohioKan }],
        },
        {
          h: 'Enrolling them in school',
          items: [
            'Grandparents in Ohio can use a Caretaker Authorization Affidavit or a Grandparent Power of Attorney. Either lets you enroll the child in school, talk to teachers and approve medical care.',
            'Other relatives usually need legal custody or guardianship from the court. Community Legal Aid can help for free if you qualify.',
            'Bring the paperwork to the APS Engagement Center: 330-761-2810.',
          ],
          links: [{ label: 'Caretaker Authorization Affidavit (form)', href: L.caretaker }, { label: 'Community Legal Aid', href: L.legalAid }],
        },
        {
          h: 'Money and benefits you might qualify for',
          items: [
            'Ohio Works First "child-only" cash help: kinship caregivers and the kids in their care can qualify. Apply through Ohio Benefits or call 844-640-6446.',
            'Medicaid, SNAP and WIC for the child.',
            'Kinship Permanency Incentive payments, if you have legal custody. Ask Summit County Children Services.',
            'Child support from the parents. Caretakers can apply through the county child support agency.',
          ],
          links: [{ label: 'Apply on Ohio Benefits', href: L.ohioBenefits }, { label: 'Food help and WIC', href: L.food }],
        },
        {
          h: 'If Children Services placed the child with you',
          p: ["Summit County Children Services has a kinship care team that answers questions, finds resources and offers support. Call 330-996-1799."],
          links: [{ label: 'Summit County kinship resources', href: L.sccsKinship }],
        },
      ],
      ne: [
        { h: 'तपाईं एक्लै हुनुहुन्न', p: ['एक्रनका धेरै बच्चा हजुरबुबा-हजुरआमा, काका-काकी, दाजुदिदी र पारिवारिक साथीले हुर्काउँछन्। तपाईंका लागि साँच्चै सहयोग छ, र धेरैजसो निःशुल्क छ। एउटा फोनबाट सुरु गर्नुहोस्।'] },
        {
          h: 'पहिले यहाँ फोन गर्नुहोस्: OhioKAN',
          callout: 'OhioKAN आफन्त र धर्मपुत्र परिवारका लागि राज्यको निःशुल्क सहायता लाइन हो। एक जना सहयोगीले तपाईं केका लागि योग्य हुनुहुन्छ भनेर बताउँछन्। 1-844-644-6526, सोम–शुक्र बिहान 8:30–बेलुका 6:30।',
          links: [{ label: 'OhioKAN', href: L.ohioKan }],
        },
        {
          h: 'स्कुलमा भर्ना',
          items: [
            'ओहायोमा हजुरबुबा-हजुरआमाले Caretaker Authorization Affidavit वा Grandparent Power of Attorney प्रयोग गर्न सक्छन्। दुवैले बच्चालाई स्कुलमा भर्ना गर्न, शिक्षकसँग कुरा गर्न र उपचारमा सहमति दिन दिन्छ।',
            'अन्य आफन्तलाई प्रायः अदालतबाट कानुनी संरक्षकत्व चाहिन्छ। योग्य हुनुहुन्छ भने Community Legal Aid ले निःशुल्क सहयोग गर्छ।',
            'कागजपत्र लिएर APS Engagement Center जानुहोस्: 330-761-2810।',
          ],
          links: [{ label: 'Caretaker Authorization Affidavit (फारम)', href: L.caretaker }, { label: 'Community Legal Aid', href: L.legalAid }],
        },
        {
          h: 'तपाईं योग्य हुन सक्ने आर्थिक सहयोग',
          items: [
            'Ohio Works First "बच्चा मात्र" नगद सहयोग: आफन्त हेरचाहकर्ता र उनीहरूले हेरेका बच्चा योग्य हुन सक्छन्। Ohio Benefits मार्फत आवेदन दिनुहोस् वा 844-640-6446 मा फोन गर्नुहोस्।',
            'बच्चाका लागि Medicaid, SNAP र WIC।',
            'कानुनी संरक्षकत्व छ भने Kinship Permanency Incentive भुक्तानी। Summit County Children Services लाई सोध्नुहोस्।',
            'आमाबुबाबाट बाल भरणपोषण। हेरचाहकर्ताले काउन्टीको child support कार्यालयमा आवेदन दिन सक्छन्।',
          ],
          links: [{ label: 'Ohio Benefits मा आवेदन', href: L.ohioBenefits }, { label: 'खाद्य सहयोग र WIC', href: L.food }],
        },
        {
          h: 'Children Services ले बच्चा तपाईंकहाँ राखेको हो भने',
          p: ['Summit County Children Services मा आफन्त हेरचाह टोली छ जसले प्रश्नको जवाफ दिन्छ, स्रोत खोज्छ र सहयोग गर्छ। 330-996-1799 मा फोन गर्नुहोस्।'],
          links: [{ label: 'समिट काउन्टी आफन्त हेरचाह स्रोत', href: L.sccsKinship }],
        },
      ],
      es: [
        { h: 'No estás solo en esto', p: ['Abuelos, tíos, hermanos mayores y amigos de la familia crían a muchos niños en Akron. Hay ayuda real para ti, y la mayoría es gratis. Empieza con una llamada.'] },
        {
          h: 'Llama primero aquí: OhioKAN',
          callout: 'OhioKAN es una línea estatal gratis para familias de parentesco y adoptivas. Una persona te explica a qué calificas. 1-844-644-6526, lun–vie 8:30 a.m.–6:30 p.m.',
          links: [{ label: 'OhioKAN', href: L.ohioKan }],
        },
        {
          h: 'Inscribirlos en la escuela',
          items: [
            'En Ohio, los abuelos pueden usar una Caretaker Authorization Affidavit o un Grandparent Power of Attorney. Cualquiera te permite inscribir al niño, hablar con los maestros y autorizar atención médica.',
            'Otros familiares normalmente necesitan custodia legal o tutela por medio de la corte. Community Legal Aid puede ayudar gratis si calificas.',
            'Lleva los papeles al Engagement Center de APS: 330-761-2810.',
          ],
          links: [{ label: 'Caretaker Authorization Affidavit (formulario)', href: L.caretaker }, { label: 'Community Legal Aid', href: L.legalAid }],
        },
        {
          h: 'Dinero y beneficios a los que podrías calificar',
          items: [
            'Ayuda en efectivo Ohio Works First "solo para el niño": los cuidadores familiares y los niños a su cargo pueden calificar. Aplica en Ohio Benefits o llama al 844-640-6446.',
            'Medicaid, SNAP y WIC para el niño.',
            'Pagos Kinship Permanency Incentive, si tienes la custodia legal. Pregunta a Summit County Children Services.',
            'Manutención de los padres. Los cuidadores pueden solicitarla en la agencia de manutención del condado.',
          ],
          links: [{ label: 'Aplicar en Ohio Benefits', href: L.ohioBenefits }, { label: 'Ayuda con comida y WIC', href: L.food }],
        },
        {
          h: 'Si Children Services te dio al niño',
          p: ['Summit County Children Services tiene un equipo de cuidado por parentesco que responde preguntas, busca recursos y da apoyo. Llama al 330-996-1799.'],
          links: [{ label: 'Recursos de parentesco del condado', href: L.sccsKinship }],
        },
      ],
    },
    sources: [
      { label: 'OhioKAN Kinship and Adoption Navigator', href: L.ohioKan },
      { label: 'Ohio Revised Code 3109.65: Caretaker authorization affidavit', href: 'https://codes.ohio.gov/ohio-revised-code/section-3109.65' },
      { label: 'Ohio Revised Code 3313.649: Enrolling a child under a POA or affidavit', href: 'https://codes.ohio.gov/ohio-revised-code/section-3313.649' },
      { label: 'Summit County Children Services: Kinship care resources', href: L.sccsKinship },
    ],
  },

  // ───────────────────────── Single parents
  {
    slug: 'single-parents',
    chip: { en: 'Single parents', ne: 'एकल अभिभावक', es: 'Familias monoparentales' },
    blurb: {
      en: "Doing it solo? Child support, childcare help, free tax prep and the stuff nobody tells you.",
      ne: 'एक्लै गर्दै हुनुहुन्छ? बाल भरणपोषण, बाल हेरचाह सहयोग, निःशुल्क कर तयारी र कसैले नभनेका कुरा।',
      es: '¿Lo haces sola o solo? Manutención, ayuda con el cuidado infantil, impuestos gratis y lo que nadie te dice.',
    },
    title: {
      en: 'Single parents in Akron: child support, childcare and money help',
      ne: 'एक्रनमा एकल अभिभावक: बाल भरणपोषण, बाल हेरचाह र आर्थिक सहयोग',
      es: 'Familias monoparentales en Akron: manutención, cuidado infantil y ayuda con dinero',
    },
    description: {
      en: 'A guide for single parents in Akron: getting child support through Summit County, help paying for childcare, free tax prep for the Earned Income Tax Credit, and free legal help.',
      ne: 'एक्रनका एकल अभिभावकका लागि गाइड: समिट काउन्टीमार्फत बाल भरणपोषण, बाल हेरचाहको खर्चमा सहयोग, निःशुल्क कर तयारी र निःशुल्क कानुनी सहयोग।',
      es: 'Guía para familias monoparentales en Akron: manutención por medio del condado de Summit, ayuda para pagar el cuidado infantil, preparación de impuestos gratis y ayuda legal gratis.',
    },
    h1: { en: 'Single parents in Akron', ne: 'एक्रनमा एकल अभिभावक', es: 'Familias monoparentales en Akron' },
    sections: {
      en: [
        { h: 'The short list', items: ['Child support: the county can set it up and collect it for you.', 'Childcare help: Ohio helps pay for daycare while you work or go to school.', 'Free tax prep: many single parents get money back through the Earned Income Tax Credit.', 'Food help: SNAP, WIC and free school meals.'] },
        {
          h: 'Child support',
          p: [
            "Summit County's Child Support Enforcement Agency (CSEA) can establish paternity, set up a support order and collect payments. Either parent can apply, and so can grandparents and other caretakers.",
            'Call 330-643-2765 or 1-800-726-2765.',
          ],
          links: [{ label: 'Summit County child support', href: L.csea }],
        },
        {
          h: 'Help paying for childcare',
          p: ["Ohio's Publicly Funded Child Care helps pay for daycare while you work, go to school or train for a job. You can also look into free Head Start and APS preschool."],
          links: [{ label: 'Our childcare guide', href: L.childcare }],
        },
        {
          h: 'Free tax prep (January to April)',
          p: [
            "The Earned Income Tax Credit and Child Tax Credit can add up to real money for single parents. Don't pay a tax shop to claim it.",
            'Community Action Akron Summit does free tax prep for eligible families: 234-206-3170. United Way also offers free prep; call 211.',
          ],
          links: [{ label: 'Community Action free tax prep', href: L.eitc }],
        },
        {
          h: 'Custody questions and legal help',
          p: ['Community Legal Aid gives free legal help on custody, support, housing and benefits to people who qualify.'],
          links: [{ label: 'Community Legal Aid', href: L.legalAid }],
        },
        {
          h: 'If you lose your housing',
          p: ["APS's Project RISE keeps kids in school when families lose housing or have to double up with others. They help with enrollment, transportation and uniforms. 330-761-2969 · projectrise@apslearns.org."],
          links: [{ label: 'Project RISE', href: L.rise }, { label: 'Food help', href: L.food }],
        },
      ],
      ne: [
        { h: 'छोटो सूची', items: ['बाल भरणपोषण: काउन्टीले तपाईंका लागि मिलाएर उठाइदिन सक्छ।', 'बाल हेरचाह सहयोग: तपाईं काम वा पढाइ गर्दा ओहायोले डेकेयरको खर्चमा सहयोग गर्छ।', 'निःशुल्क कर तयारी: धेरै एकल अभिभावकले Earned Income Tax Credit बाट पैसा फिर्ता पाउँछन्।', 'खाद्य सहयोग: SNAP, WIC र निःशुल्क स्कुल खाना।'] },
        {
          h: 'बाल भरणपोषण (child support)',
          p: [
            'समिट काउन्टीको Child Support Enforcement Agency (CSEA) ले पितृत्व स्थापना, भरणपोषण आदेश र भुक्तानी उठाउन सक्छ। आमा वा बुबा जो कोहीले आवेदन दिन सक्छन्, र हजुरबुबा-हजुरआमा र अन्य हेरचाहकर्ताले पनि।',
            '330-643-2765 वा 1-800-726-2765 मा फोन गर्नुहोस्।',
          ],
          links: [{ label: 'समिट काउन्टी बाल भरणपोषण', href: L.csea }],
        },
        {
          h: 'बाल हेरचाहको खर्चमा सहयोग',
          p: ['ओहायोको Publicly Funded Child Care ले तपाईं काम, पढाइ वा तालिम लिँदा डेकेयरको खर्चमा सहयोग गर्छ। निःशुल्क Head Start र APS प्रिस्कुल पनि हेर्नुहोस्।'],
          links: [{ label: 'हाम्रो बाल हेरचाह गाइड', href: L.childcare }],
        },
        {
          h: 'निःशुल्क कर तयारी (जनवरीदेखि अप्रिल)',
          p: [
            'Earned Income Tax Credit र Child Tax Credit एकल अभिभावकका लागि राम्रै रकम हुन सक्छ। यसका लागि कर पसललाई पैसा नतिर्नुहोस्।',
            'Community Action Akron Summit ले योग्य परिवारका लागि निःशुल्क कर तयारी गर्छ: 234-206-3170। United Way ले पनि निःशुल्क गर्छ; 211 मा फोन गर्नुहोस्।',
          ],
          links: [{ label: 'Community Action निःशुल्क कर तयारी', href: L.eitc }],
        },
        {
          h: 'संरक्षकत्वसम्बन्धी प्रश्न र कानुनी सहयोग',
          p: ['Community Legal Aid ले योग्य व्यक्तिलाई संरक्षकत्व, भरणपोषण, आवास र सुविधाबारे निःशुल्क कानुनी सहयोग दिन्छ।'],
          links: [{ label: 'Community Legal Aid', href: L.legalAid }],
        },
        {
          h: 'घर गुमाउनुभयो भने',
          p: ['परिवारले घर गुमाउँदा वा अरूसँग बस्नुपर्दा APS को Project RISE ले बच्चालाई स्कुलमै राख्छ। भर्ना, यातायात र युनिफर्ममा सहयोग गर्छ। 330-761-2969 · projectrise@apslearns.org।'],
          links: [{ label: 'Project RISE', href: L.rise }, { label: 'खाद्य सहयोग', href: L.food }],
        },
      ],
      es: [
        { h: 'La lista corta', items: ['Manutención: el condado puede establecerla y cobrarla por ti.', 'Ayuda con el cuidado infantil: Ohio ayuda a pagar la guardería mientras trabajas o estudias.', 'Impuestos gratis: muchas familias monoparentales reciben dinero con el Earned Income Tax Credit.', 'Ayuda con comida: SNAP, WIC y comidas escolares gratis.'] },
        {
          h: 'Manutención (child support)',
          p: [
            'La Child Support Enforcement Agency (CSEA) del condado de Summit puede establecer la paternidad, crear una orden de manutención y cobrar los pagos. Puede aplicar cualquiera de los padres, y también abuelos y otros cuidadores.',
            'Llama al 330-643-2765 o al 1-800-726-2765.',
          ],
          links: [{ label: 'Manutención del condado de Summit', href: L.csea }],
        },
        {
          h: 'Ayuda para pagar el cuidado infantil',
          p: ['Publicly Funded Child Care de Ohio ayuda a pagar la guardería mientras trabajas, estudias o te capacitas. También revisa Head Start y el preescolar de APS, que pueden ser gratis.'],
          links: [{ label: 'Nuestra guía de cuidado infantil', href: L.childcare }],
        },
        {
          h: 'Impuestos gratis (enero a abril)',
          p: [
            'El Earned Income Tax Credit y el Child Tax Credit pueden sumar bastante dinero para familias monoparentales. No le pagues a una tienda de impuestos para reclamarlo.',
            'Community Action Akron Summit prepara impuestos gratis para familias que califican: 234-206-3170. United Way también lo hace gratis; llama al 211.',
          ],
          links: [{ label: 'Impuestos gratis con Community Action', href: L.eitc }],
        },
        {
          h: 'Preguntas de custodia y ayuda legal',
          p: ['Community Legal Aid da ayuda legal gratis en temas de custodia, manutención, vivienda y beneficios a quienes califican.'],
          links: [{ label: 'Community Legal Aid', href: L.legalAid }],
        },
        {
          h: 'Si pierdes tu vivienda',
          p: ['Project RISE de APS mantiene a los niños en la escuela cuando la familia pierde su vivienda o tiene que vivir con otros. Ayudan con inscripción, transporte y uniformes. 330-761-2969 · projectrise@apslearns.org.'],
          links: [{ label: 'Project RISE', href: L.rise }, { label: 'Ayuda con comida', href: L.food }],
        },
      ],
    },
    sources: [
      { label: 'Summit County Prosecutor: Child Support Enforcement Agency', href: L.csea },
      { label: 'Community Action Akron Summit: Earned Income Tax Credit', href: L.eitc },
      { label: 'Akron Public Schools: Project RISE', href: L.rise },
      { label: 'Community Legal Aid', href: L.legalAid },
    ],
  },

  // ───────────────────────── Foster families
  {
    slug: 'foster-families',
    chip: { en: 'Foster families', ne: 'फस्टर परिवार', es: 'Familias de acogida' },
    blurb: {
      en: "Fostering now, or thinking about it? School rights for kids in care and how to get started in Summit County.",
      ne: 'अहिले फस्टर गर्दै हुनुहुन्छ वा सोच्दै हुनुहुन्छ? फस्टर बच्चाका स्कुल अधिकार र समिट काउन्टीमा कसरी सुरु गर्ने।',
      es: '¿Eres familia de acogida o lo estás pensando? Derechos escolares de los niños en acogida y cómo empezar en el condado de Summit.',
    },
    title: {
      en: 'Foster families in Akron: school rights and how to become a foster parent',
      ne: 'एक्रनमा फस्टर परिवार: स्कुल अधिकार र फस्टर अभिभावक कसरी बन्ने',
      es: 'Familias de acogida en Akron: derechos escolares y cómo ser familia de acogida',
    },
    description: {
      en: 'For foster families in Akron: kids in foster care can stay in their school with transportation, every district has a foster care liaison, and how to become a foster parent with Summit County Children Services.',
      ne: 'एक्रनका फस्टर परिवारका लागि: फस्टर बच्चा यातायातसहित आफ्नै स्कुलमा रहन सक्छन्, हरेक जिल्लामा फस्टर सम्पर्क व्यक्ति हुन्छ, र Summit County Children Services सँग फस्टर अभिभावक कसरी बन्ने।',
      es: 'Para familias de acogida en Akron: los niños en acogida pueden quedarse en su escuela con transporte, cada distrito tiene un enlace de acogida, y cómo ser familia de acogida con Summit County Children Services.',
    },
    h1: { en: 'Foster families in Akron', ne: 'एक्रनमा फस्टर परिवार', es: 'Familias de acogida en Akron' },
    sections: {
      en: [
        {
          h: 'School rights for kids in foster care',
          items: [
            "A child in foster care can stay at their school of origin when that's best for them, even after moving, and the district has to make sure they get there.",
            "If they do change schools, the new school has to enroll them right away, even before records arrive.",
            'Every Ohio school district has a foster care liaison. Ask the school or the caseworker who it is.',
            'Kids in foster care qualify for Head Start no matter the family income, and every APS student already eats free.',
          ],
          links: [{ label: 'Ohio: students in foster care', href: L.fosterEd }, { label: 'Childcare and Head Start', href: L.childcare }],
        },
        {
          h: 'Get help for the kid in your home',
          items: [
            'Special education: a move can mean a new school team. Bring the last IEP or 504 plan and ask for a meeting in the first week.',
            "Adopting, or did you already? OhioKAN helps adoptive families too: 1-844-644-6526.",
          ],
          links: [{ label: 'IEP and 504 rights', href: L.iep }, { label: 'OhioKAN', href: L.ohioKan }],
        },
        {
          h: 'Thinking about fostering?',
          p: [
            'Summit County Children Services has hundreds of kids in its care and not enough foster homes, especially for teens, babies and groups of siblings.',
            "You can be single or married, rent or own, with or without kids of your own. You must be at least 18. There's also respite fostering, where you give foster families a short break.",
            'Step one is a free information meeting. Call 330-379-1990.',
          ],
          links: [{ label: 'Foster with Summit County', href: L.sccsFoster }],
        },
      ],
      ne: [
        {
          h: 'फस्टर बच्चाका स्कुल अधिकार',
          items: [
            'फस्टर हेरचाहमा रहेको बच्चा, घर सरे पनि, आफ्नो लागि राम्रो भए पुरानै स्कुलमा रहन सक्छ, र जिल्लाले उसलाई त्यहाँ पुर्‍याउने व्यवस्था गर्नुपर्छ।',
            'स्कुल फेर्नुपरे नयाँ स्कुलले कागजपत्र नआउँदै तुरुन्तै भर्ना गर्नुपर्छ।',
            'ओहायोको हरेक स्कुल जिल्लामा फस्टर हेरचाह सम्पर्क व्यक्ति हुन्छ। स्कुल वा केसवर्करलाई सोध्नुहोस्।',
            'फस्टर बच्चा परिवारको आम्दानी जेसुकै भए पनि Head Start का लागि योग्य हुन्छन्, र APS का सबै विद्यार्थीले पहिल्यै निःशुल्क खाना खान्छन्।',
          ],
          links: [{ label: 'ओहायो: फस्टर हेरचाहका विद्यार्थी', href: L.fosterEd }, { label: 'बाल हेरचाह र Head Start', href: L.childcare }],
        },
        {
          h: 'घरमा रहेको बच्चाका लागि सहयोग',
          items: [
            'विशेष शिक्षा: घर सर्दा नयाँ स्कुल टोली हुन सक्छ। पछिल्लो IEP वा 504 योजना लिएर पहिलो हप्तामै बैठक माग्नुहोस्।',
            'धर्मपुत्र लिँदै हुनुहुन्छ वा लिइसक्नुभयो? OhioKAN ले धर्मपुत्र परिवारलाई पनि सहयोग गर्छ: 1-844-644-6526।',
          ],
          links: [{ label: 'IEP र 504 अधिकार', href: L.iep }, { label: 'OhioKAN', href: L.ohioKan }],
        },
        {
          h: 'फस्टर गर्ने सोच्दै हुनुहुन्छ?',
          p: [
            'Summit County Children Services को हेरचाहमा सयौं बच्चा छन् तर फस्टर घर पुगेका छैनन्, विशेषगरी किशोरकिशोरी, शिशु र दाजुभाइदिदीबहिनीका समूहका लागि।',
            'तपाईं एकल वा विवाहित, भाडामा वा आफ्नै घरमा, आफ्नै बच्चासहित वा बिना हुन सक्नुहुन्छ। कम्तीमा 18 वर्ष हुनुपर्छ। फस्टर परिवारलाई छोटो विश्राम दिने respite फस्टर पनि छ।',
            'पहिलो चरण निःशुल्क जानकारी बैठक हो। 330-379-1990 मा फोन गर्नुहोस्।',
          ],
          links: [{ label: 'समिट काउन्टीसँग फस्टर', href: L.sccsFoster }],
        },
      ],
      es: [
        {
          h: 'Derechos escolares de los niños en acogida',
          items: [
            'Un niño en acogida puede quedarse en su escuela de origen cuando eso es lo mejor para él, aunque se mude, y el distrito tiene que asegurarse de que llegue.',
            'Si cambia de escuela, la nueva escuela tiene que inscribirlo de inmediato, aunque todavía no lleguen sus registros.',
            'Cada distrito escolar de Ohio tiene un enlace para niños en acogida. Pregunta a la escuela o al trabajador social quién es.',
            'Los niños en acogida califican para Head Start sin importar los ingresos, y todos los estudiantes de APS ya comen gratis.',
          ],
          links: [{ label: 'Ohio: estudiantes en acogida', href: L.fosterEd }, { label: 'Cuidado infantil y Head Start', href: L.childcare }],
        },
        {
          h: 'Ayuda para el niño en tu casa',
          items: [
            'Educación especial: una mudanza puede significar un nuevo equipo escolar. Lleva el último IEP o plan 504 y pide una reunión la primera semana.',
            '¿Vas a adoptar o ya adoptaste? OhioKAN también ayuda a familias adoptivas: 1-844-644-6526.',
          ],
          links: [{ label: 'Derechos IEP y 504', href: L.iep }, { label: 'OhioKAN', href: L.ohioKan }],
        },
        {
          h: '¿Estás pensando en ser familia de acogida?',
          p: [
            'Summit County Children Services tiene cientos de niños bajo su cuidado y no suficientes hogares de acogida, sobre todo para adolescentes, bebés y grupos de hermanos.',
            'Puedes ser soltero o casado, rentar o ser dueño, con o sin hijos propios. Tienes que tener al menos 18 años. También existe la acogida de respiro, en la que das un descanso corto a otras familias de acogida.',
            'El primer paso es una reunión informativa gratis. Llama al 330-379-1990.',
          ],
          links: [{ label: 'Ser familia de acogida en Summit', href: L.sccsFoster }],
        },
      ],
    },
    sources: [
      { label: 'Ohio Department of Education and Workforce: Students in foster care', href: L.fosterEd },
      { label: 'Ohio: Transportation supports for students in foster care', href: 'https://education.ohio.gov/Topics/Student-Supports/Foster-Care/Transportation' },
      { label: 'Summit County Children Services: Foster care', href: L.sccsFoster },
      { label: 'Office of Head Start: Apply for services', href: 'https://acf.gov/ohs/programs-services/apply-services' },
    ],
  },
];

export const findFamilyGuide = (slug: string) => FAMILY_GUIDES.find((g) => g.slug === slug)!;
