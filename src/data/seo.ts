// Search titles and meta descriptions for every page, in one place.
// Keep titles under about 60 characters and descriptions around 120–160,
// so Google shows them without cutting them off.
// Key: language code + English path. Pages not listed fall back to what the page sets.

type Meta = { title: string; description: string };

export const SEO: Record<string, Meta> = {
  // ── English
  'en/': { title: 'Rubber City Parents | Akron school news, help and free stuff', description: 'For Akron parents and caregivers: APS news in plain English, every deadline in one place, free things to do and real help. In English, Nepali and Spanish.' },
  'en/guides/': { title: 'Guides for Akron Parents | Rubber City Parents', description: 'Plain-English guides for Akron families: the APS calendar, enrollment, snow days, free meals, IEP rights, childcare, food help and free things to do.' },
  'en/calendar/': { title: 'Akron Public Schools Calendar 2026-27: Days Off & Breaks', description: 'Every APS day off for 2026-27 in one list: first and last day of school, winter and spring break, teacher days and holidays. Add it to your phone calendar.' },
  'en/enrollment/': { title: 'How to Enroll in Akron Public Schools (and Open Enrollment)', description: 'How to enroll your kid in Akron Public Schools, what to bring, how open enrollment and school choice work, and who to call at the APS Engagement Center.' },
  'en/snow-days/': { title: 'Is Akron Public Schools Closed Today? Snow Day Guide', description: 'How APS announces snow days, delays and closings, when they decide, where to check, and what happens on early dismissal days. Plain English, no rumors.' },
  'en/school-meals/': { title: 'Free School Meals at Akron Public Schools', description: 'Every APS student gets free breakfast and lunch every school day, with no application. Plus where Akron kids 18 and under can eat free in the summer.' },
  'en/iep-504/': { title: 'IEP and 504 Rights in Akron: How to Get Help', description: 'How to get an IEP or 504 plan at Akron Public Schools: a letter to request an evaluation, the Ohio deadlines schools must meet, and free help for parents.' },
  'en/school-board/': { title: 'How to Talk to the Akron School Board', description: 'When the Akron Board of Education meets, how to sign up for 3 minutes of public comment, what works, and how to email all seven board members at once.' },
  'en/food-help/': { title: 'Food Help in Akron: WIC, SNAP and Food Pantries', description: 'How Akron families get WIC, SNAP and free groceries: who qualifies, Akron WIC clinic hours, how to apply for SNAP, and how to find a food pantry today.' },
  'en/childcare/': { title: 'Childcare Help in Akron: Daycare, Head Start, Preschool', description: 'How Akron parents get help paying for daycare, find a licensed provider, and sign up for free Head Start or APS preschool. Where to apply and who to call.' },
  'en/free-things-to-do/': { title: 'Free Things to Do With Kids in Akron', description: 'Library storytimes, Metro Parks nature centers, free Thursdays at the Akron Art Museum, and $2 to $5 zoo and museum entry with an EBT or WIC card.' },
  'en/events/': { title: 'Free and Cheap Kids Events in Akron This Month', description: 'A day-by-day calendar of free and low-cost things to do with kids in Akron: library events, Metro Parks programs, museum free days and more. Real dates and times.' },
  'en/families/': { title: 'Guides for Every Akron Family | Rubber City Parents', description: 'Help written for LGBTQ+ families, families new to Akron, relatives raising kids, single parents and foster families, with real Akron resources and phone numbers.' },
  'en/families/lgbtq/': { title: 'LGBTQ+ Families in Akron: Community and Support', description: 'For LGBTQ+ parents and parents of LGBTQ+ kids in Akron: CANAPI, PFLAG, the Summa Pride Clinic, tips for school, and crisis lines that are open 24/7.' },
  'en/families/new-to-akron/': { title: 'New to Akron With Kids? Start Here', description: 'A first-month checklist for families new to Akron, including immigrant and refugee families: school enrollment, free interpreters, health care, food and community.' },
  'en/families/caregivers/': { title: "Raising a Relative's Kids in Akron: Kinship Guide", description: 'For grandparents and relatives raising kids in Akron: how to enroll them in school, money you may qualify for, OhioKAN and Summit County kinship help.' },
  'en/families/single-parents/': { title: 'Single Parents in Akron: Child Support and Help', description: 'For single parents in Akron: child support through Summit County, help paying for childcare, free tax prep for the EITC, food help and free legal help.' },
  'en/families/foster-families/': { title: 'Foster Families in Akron: School Rights and Support', description: 'School rights for kids in foster care, Head Start eligibility, and how to become a foster parent with Summit County Children Services.' },
  'en/about/': { title: 'About Rubber City Parents', description: 'A free guide for Akron families in English, Nepali and Spanish, run by Akron parents and started by an APS alum. Pro-public school and for every family.' },
  'en/contact/': { title: 'Contact Rubber City Parents', description: 'Questions, corrections, an event we missed, or want to help proofread Nepali or Spanish pages? Send Rubber City Parents a message and we will get back to you.' },

  // ── Nepali
  'ne/': { title: 'Rubber City Parents | एक्रनका अभिभावकका लागि', description: 'एक्रनका अभिभावक र हेरचाहकर्ताका लागि: सरल भाषामा APS समाचार, सबै म्याद एकै ठाउँमा, निःशुल्क गतिविधि र सहयोग। अङ्ग्रेजी, नेपाली र स्पेनिसमा।' },
  'ne/guides/': { title: 'एक्रनका अभिभावकका लागि गाइड | Rubber City Parents', description: 'एक्रनका परिवारका लागि सरल गाइड: APS क्यालेन्डर, भर्ना, हिउँका दिन, निःशुल्क खाना, IEP अधिकार, बाल हेरचाह र खाद्य सहयोग।' },
  'ne/calendar/': { title: 'एक्रन पब्लिक स्कुल क्यालेन्डर 2026-27: बिदाका दिन', description: '2026-27 का सबै APS बिदा एउटै सूचीमा: स्कुलको पहिलो र अन्तिम दिन, जाडो र वसन्त बिदा, शिक्षक दिन र चाडपर्व। फोनको क्यालेन्डरमा थप्नुहोस्।' },
  'ne/enrollment/': { title: 'एक्रन पब्लिक स्कुलमा कसरी भर्ना गर्ने', description: 'एक्रन पब्लिक स्कुलमा बच्चालाई कसरी भर्ना गर्ने, के ल्याउने, खुला भर्ना र स्कुल छनोट कसरी काम गर्छ, र APS Engagement Center मा कसलाई फोन गर्ने।' },
  'ne/snow-days/': { title: 'के आज एक्रन पब्लिक स्कुल बन्द छ?', description: 'APS ले हिउँका दिन, ढिलाइ र स्कुल बन्द कसरी घोषणा गर्छ, कहिले निर्णय हुन्छ, कहाँ हेर्ने, र छिटो छुट्टी हुँदा के हुन्छ।' },
  'ne/school-meals/': { title: 'एक्रन पब्लिक स्कुलमा निःशुल्क खाना', description: 'APS का हरेक विद्यार्थीले हरेक स्कुल दिन निःशुल्क बिहानको खाजा र दिउँसोको खाना पाउँछन्, कुनै आवेदन चाहिँदैन। गर्मीमा निःशुल्क खाना कहाँ पाइन्छ।' },
  'ne/iep-504/': { title: 'एक्रनमा IEP र 504 अधिकार', description: 'एक्रन पब्लिक स्कुलमा IEP वा 504 योजना कसरी पाउने: मूल्याङ्कन माग्ने पत्र, स्कुलले पूरा गर्नुपर्ने ओहायोका म्याद, र अभिभावकका लागि निःशुल्क सहयोग।' },
  'ne/school-board/': { title: 'एक्रन स्कुल बोर्डसँग कसरी कुरा गर्ने', description: 'एक्रन शिक्षा बोर्ड कहिले बस्छ, सार्वजनिक टिप्पणीमा 3 मिनेट बोल्न कसरी दर्ता गर्ने, के काम गर्छ, र सातै सदस्यलाई एकैपटक कसरी इमेल गर्ने।' },
  'ne/food-help/': { title: 'एक्रनमा खाद्य सहयोग: WIC, SNAP र खाद्य भण्डार', description: 'एक्रनका परिवारले WIC, SNAP र निःशुल्क किराना कसरी पाउने: को योग्य छ, WIC क्लिनिकको समय, SNAP आवेदन, र आजै खाद्य भण्डार कसरी खोज्ने।' },
  'ne/childcare/': { title: 'एक्रनमा बाल हेरचाह सहयोग र निःशुल्क प्रिस्कुल', description: 'एक्रनका अभिभावकले डेकेयरको खर्चमा सहयोग कसरी पाउने, इजाजतप्राप्त डेकेयर कसरी खोज्ने, र निःशुल्क Head Start वा APS प्रिस्कुलमा कसरी भर्ना गर्ने।' },
  'ne/free-things-to-do/': { title: 'एक्रनमा बच्चासँग निःशुल्क गतिविधि', description: 'पुस्तकालयमा कथा वाचन, मेट्रो पार्कका प्रकृति केन्द्र, बिहिबार Akron Art Museum निःशुल्क, र EBT वा WIC कार्डले $2 देखि $5 मा चिडियाखाना र संग्रहालय।' },
  'ne/events/': { title: 'यस महिना एक्रनमा बच्चाका लागि निःशुल्क कार्यक्रम', description: 'एक्रनमा बच्चासँग गर्न सकिने निःशुल्क र सस्ता कार्यक्रमको दैनिक क्यालेन्डर: पुस्तकालय, मेट्रो पार्क, संग्रहालयका निःशुल्क दिन र अरू। साँचो मिति र समय।' },
  'ne/families/': { title: 'हरेक परिवारका लागि गाइड | Rubber City Parents', description: 'LGBTQ+ परिवार, एक्रनमा नयाँ आएका परिवार, बच्चा हुर्काउने आफन्त, एकल अभिभावक र फस्टर परिवारका लागि एक्रनका साँचो स्रोत र फोन नम्बरसहित गाइड।' },
  'ne/families/lgbtq/': { title: 'एक्रनमा LGBTQ+ परिवार: समुदाय र सहयोग', description: 'एक्रनका LGBTQ+ अभिभावक र LGBTQ+ बच्चाका अभिभावकका लागि: CANAPI, PFLAG, Summa Pride Clinic, स्कुलसम्बन्धी सुझाव र 24 घण्टे सहायता लाइन।' },
  'ne/families/new-to-akron/': { title: 'बच्चासहित एक्रनमा नयाँ? यहाँबाट सुरु गर्नुहोस्', description: 'एक्रनमा नयाँ आएका परिवार, आप्रवासी र शरणार्थीसहित, का लागि पहिलो महिनाको सूची: स्कुल भर्ना, निःशुल्क दोभाषे, स्वास्थ्य, खाना र समुदाय।' },
  'ne/families/caregivers/': { title: 'एक्रनमा आफन्तका बच्चा हुर्काउँदै', description: 'एक्रनमा बच्चा हुर्काउने हजुरबुबा-हजुरआमा र आफन्तका लागि: स्कुलमा भर्ना, पाउन सकिने आर्थिक सहयोग, OhioKAN र समिट काउन्टीको सहयोग।' },
  'ne/families/single-parents/': { title: 'एक्रनमा एकल अभिभावक: भरणपोषण र सहयोग', description: 'एक्रनका एकल अभिभावकका लागि: समिट काउन्टीमार्फत बाल भरणपोषण, बाल हेरचाहको खर्चमा सहयोग, निःशुल्क कर तयारी, खाद्य सहयोग र निःशुल्क कानुनी सहयोग।' },
  'ne/families/foster-families/': { title: 'एक्रनमा फस्टर परिवार: स्कुल अधिकार र सहयोग', description: 'फस्टर हेरचाहका बच्चाका स्कुल अधिकार, Head Start योग्यता, र Summit County Children Services सँग फस्टर अभिभावक कसरी बन्ने।' },
  'ne/contact/': { title: 'Rubber City Parents लाई सम्पर्क गर्नुहोस्', description: 'प्रश्न, सुधार, हामीले छुटाएको कार्यक्रम, वा नेपाली पृष्ठ जाँच गर्न मद्दत गर्न चाहनुहुन्छ? Rubber City Parents लाई सन्देश पठाउनुहोस्।' },

  // ── Spanish
  'es/': { title: 'Rubber City Parents | Para familias de Akron', description: 'Para familias de Akron: noticias de APS en lenguaje sencillo, todas las fechas límite en un lugar, cosas gratis y ayuda real. En inglés, nepalí y español.' },
  'es/guides/': { title: 'Guías para familias de Akron | Rubber City Parents', description: 'Guías en lenguaje sencillo para familias de Akron: calendario de APS, inscripción, días de nieve, comidas gratis, derechos IEP, cuidado infantil y ayuda con comida.' },
  'es/calendar/': { title: 'Calendario de Akron Public Schools 2026-27', description: 'Todos los días sin clases de APS en 2026-27: primer y último día, vacaciones de invierno y primavera, días de maestros y feriados. Agrégalo a tu teléfono.' },
  'es/enrollment/': { title: 'Cómo inscribirte en Akron Public Schools', description: 'Cómo inscribir a tu hijo en Akron Public Schools, qué llevar, cómo funciona la inscripción abierta y la elección de escuela, y a quién llamar en APS.' },
  'es/snow-days/': { title: '¿Está cerrado Akron Public Schools hoy?', description: 'Cómo anuncia APS los días de nieve, retrasos y cierres, cuándo decide, dónde revisar, y qué pasa en los días de salida temprana. Sin rumores.' },
  'es/school-meals/': { title: 'Comidas gratis en Akron Public Schools', description: 'Todos los estudiantes de APS reciben desayuno y almuerzo gratis cada día de clases, sin solicitud. Y dónde comen gratis los niños de Akron en verano.' },
  'es/iep-504/': { title: 'Derechos IEP y 504 en Akron: cómo pedir ayuda', description: 'Cómo conseguir un IEP o plan 504 en Akron Public Schools: carta para pedir una evaluación, plazos de Ohio que la escuela debe cumplir y ayuda gratis.' },
  'es/school-board/': { title: 'Cómo hablar con la junta escolar de Akron', description: 'Cuándo se reúne la Junta de Educación de Akron, cómo inscribirte para 3 minutos de comentario público y cómo escribir a los siete miembros a la vez.' },
  'es/food-help/': { title: 'Ayuda con comida en Akron: WIC, SNAP y despensas', description: 'Cómo reciben las familias de Akron WIC, SNAP y comida gratis: quién califica, horarios de las clínicas WIC, cómo aplicar a SNAP y cómo encontrar una despensa.' },
  'es/childcare/': { title: 'Cuidado infantil en Akron: ayuda y preescolar gratis', description: 'Cómo recibir ayuda para pagar la guardería en Akron, encontrar un proveedor con licencia e inscribirte en Head Start o el preescolar gratis de APS.' },
  'es/free-things-to-do/': { title: 'Cosas gratis para hacer con niños en Akron', description: 'Cuentos en la biblioteca, centros de naturaleza de Metro Parks, jueves gratis en el Akron Art Museum, y zoológico y museos por $2 a $5 con EBT o WIC.' },
  'es/events/': { title: 'Eventos gratis y baratos para niños en Akron', description: 'Calendario día por día de cosas gratis y baratas para hacer con niños en Akron: biblioteca, Metro Parks, días gratis en museos y más. Fechas y horas reales.' },
  'es/families/': { title: 'Guías para todas las familias de Akron', description: 'Ayuda para familias LGBTQ+, familias nuevas en Akron, familiares que crían niños, familias monoparentales y de acogida, con recursos y teléfonos reales.' },
  'es/families/lgbtq/': { title: 'Familias LGBTQ+ en Akron: comunidad y apoyo', description: 'Para madres y padres LGBTQ+ y familias de niños LGBTQ+ en Akron: CANAPI, PFLAG, la Summa Pride Clinic, consejos para la escuela y líneas de ayuda 24/7.' },
  'es/families/new-to-akron/': { title: '¿Nuevos en Akron con niños? Empieza aquí', description: 'Lista del primer mes para familias nuevas en Akron, incluidas familias inmigrantes y refugiadas: escuela, intérpretes gratis, salud, comida y comunidad.' },
  'es/families/caregivers/': { title: 'Criando a los hijos de un familiar en Akron', description: 'Para abuelos y familiares que crían niños en Akron: cómo inscribirlos en la escuela, apoyo económico, OhioKAN y la ayuda del condado de Summit.' },
  'es/families/single-parents/': { title: 'Familias monoparentales en Akron: ayuda', description: 'Para familias monoparentales en Akron: manutención con el condado de Summit, ayuda con el cuidado infantil, impuestos gratis, comida y ayuda legal gratis.' },
  'es/families/foster-families/': { title: 'Familias de acogida en Akron: derechos y apoyo', description: 'Derechos escolares de los niños en acogida, Head Start, y cómo ser familia de acogida con Summit County Children Services.' },
  'es/contact/': { title: 'Contacta a Rubber City Parents', description: '¿Preguntas, correcciones, un evento que nos faltó, o quieres ayudar a revisar las páginas en español? Envía un mensaje a Rubber City Parents.' },
};

export const seoFor = (lang: string, path: string) => SEO[`${lang}${path}`];
