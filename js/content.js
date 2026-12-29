// All the words and projects of the site. Edit here; the page rebuilds itself from this file.
// Each text is [Arabic, English].
const TEXT = {
  name: ['أحمد المصري', 'Ahmed El-Masri'],
  skip: ['تخطَّ الشارع إلى «عنّي»', 'Skip the street, go to About'],
  navWork: ['المشاريع', 'Projects'],
  navDesign: ['التصاميم', 'Design'],
  navAbout: ['عنّي', 'About'],
  navContact: ['تواصل', 'Contact'],
  lead: ['ببني تطبيقات ومواقع لناس من حواليّ: صيدلية، محل، مدرسة، ومؤسسة. انزل وامشِ معي بالشارع.', 'I build apps and websites for people around me: a pharmacy, a shop, a school, a foundation. Scroll to walk down the street.'],
  powerOn: { dark: ['ولّع الشارع', 'Light up the street'], light: ['افتح المحلات', 'Open the shops'] },
  powerOff: { dark: ['طفّي الشارع', 'Lights off'], light: ['سكّر المحلات', 'Close the shops'] },
  theme: { dark: ['حوّل لنهار', 'Switch to day'], light: ['حوّل لليل', 'Switch to night'] },
  postersTitle: ['حيطة جمرة', 'The Jamra wall'],
  postersText: ['بوسترات من حملة «كذبة التسويق الرقمي» اللي اشتغلناها بفريق جمرة. اكبس على أي بوستر لتكبّره.', 'Posters from “The Digital Marketing Lie”, a campaign we made as the Jamra team. Tap a poster to enlarge it.'],
  poster: ['بوستر', 'Poster'],
  prev: ['السابق', 'Previous'],
  next: ['التالي', 'Next'],
  close: ['إغلاق', 'Close'],
  aboutTitle: ['مين أحمد؟', 'Who is Ahmed?'],
  toolsTitle: ['بشو بشتغل', 'What I work with'],
  contactTitle: ['المحل الجاي إلك', 'The next shop is yours'],
  contactText: ['احكيلي شو بتشتغل وشو اللي بيغلّبك فيه، وبنشوف سوا كيف نحوّله لتطبيق أو موقع.', 'Tell me what you do and what slows you down, and we will work out how an app or a website can fix it.'],
  whatsapp: ['راسلني واتساب', 'Message me on WhatsApp'],
  email: ['ابعتلي إيميل', 'Send me an email'],
  emptySign: ['محلك هون', 'Your shop here'],
  note: ['شاشات التطبيقات المعروضة فيها بيانات تجريبية.', 'App screens shown here use sample data.'],
  stops: ['محلات الشارع', 'Shops on the street'],
};

const PROJECTS = [
  { id: 'pharmacy', color: '#0f8a6d', font: 'Marhey', wall: '#8d78b0', roof: 'tank',
    sign: ['صيدليتك', 'Pharmapro'], title: ['صيدليتك', 'Pharmapro'],
    who: ['لأبوي الصيدلي', 'For my father, a pharmacist'],
    text: ['نظام كامل للصيدلية: بيع، مخزون بتواريخ الصلاحية، موردين وديون. وبيضل شغّال والنت قاطع.', 'A full pharmacy system: sales, stock with expiry dates, suppliers and debts. It keeps working when the internet is down.'],
    tech: 'React, Dexie, Capacitor', link: 'https://ahmadmoh-911.github.io/pharmacy/', open: ['افتح التطبيق', 'Open the app'] },
  { id: 'store', color: '#c8102e', font: 'Rakkas', wall: '#a07fa8', roof: 'dish',
    sign: ['ستور هاب', 'Store Hub'], title: ['ستور هاب', 'Store Hub'],
    who: ['لصاحب محل ملابس', 'For a clothing shop owner'],
    text: ['نقطة بيع وفواتير ومخزون للمحل. بيحسب الربح الحقيقي لكل قطعة، وبيحفظ نسخة احتياطية على Google Drive.', 'Point of sale, invoices and stock for the shop. It works out the real profit on every item and backs up to Google Drive.'],
    tech: 'JavaScript, IndexedDB, Cloudflare', link: 'https://my-store.ahmadmoh911.workers.dev', open: ['افتح التطبيق', 'Open the app'] },
  { id: 'beauty', color: '#7a1f33', font: 'Aref Ruqaa', wall: '#b58aa6', roof: 'laundry',
    sign: ['بيوتي زون', 'Beauty Zone'], title: ['بيوتي زون', 'Beauty Zone'],
    who: ['متجر إلكتروني للعناية والمكياج', 'An online beauty store'],
    text: ['متجر شغّال ولسا بيكبر، ووراه لوحة بتدخلها المحلات المورّدة وبتحدّث أسعارها وتوفّر منتجاتها بنفسها.', 'A live store that is still growing. Behind it, supplier shops log in to a dashboard and update their own prices and stock.'],
    tech: 'JavaScript, Supabase, Cloudflare', link: 'https://beautyzone911.com', open: ['زور المتجر', 'Visit the store'] },
  { id: 'sanabel', color: '#1c5a78', font: 'Lalezar', wall: '#8a86bd', roof: 'solar',
    sign: ['مدرسة سنابل', 'Sanabel School'], title: ['منصة سنابل', 'Sanabel School'],
    who: ['لمدرسة خاصة', 'For a private school'],
    text: ['كل صف إله مكانه: واجبات وأوراق عمل وإعلانات. الورقة اللي فتحها الطالب مرة بتفتح بعدين بدون نت.', 'Every class has its own space for homework, worksheets and news. A sheet a student has opened once opens again offline.'],
    tech: 'React, Supabase, PWA', link: 'https://sanabel-school.ahmadmoh911.workers.dev', open: ['افتح المنصة', 'Open the platform'] },
  { id: 'spark', color: '#e07a1f', font: 'Marhey', wall: '#9a7bb5', roof: 'tank',
    sign: ['طلاب سبارك', 'Spark Students'], title: ['طلاب سبارك', 'Spark Students'],
    who: ['لطلاب مؤسسة سبارك', 'For students of the Spark foundation'],
    text: ['عضوية لكل طالب فيها دوراته وشهاداته وشغله، وستوريات بتعيش 24 ساعة. ولسا بطوّر فيه.', 'A profile for every student with their courses, certificates and work, plus stories that last 24 hours. Still in development.'],
    tech: 'React, Supabase, PWA', link: 'https://ahmadmoh-911.github.io/spark-members/', open: ['افتح التطبيق', 'Open the app'] },
  { id: 'sound', color: '#2f6df0', font: 'Lalezar', wall: '#7f77b8', roof: 'dish',
    sign: ['ساوند هاب', 'SoundHub'], title: ['ساوند هاب', 'SoundHub'],
    who: ['عملته لنفسي', 'I made this one for myself'],
    text: ['تطبيق أندرويد بيعطي كل سماعة أو سبيكر إعدادات صوت خاصة فيه، وبتتفعّل لحالها أول ما تشبكه.', 'An Android app that gives every headphone and speaker its own sound profile, switched on the moment it connects.'],
    tech: 'Kotlin, Android, Bluetooth' },
  { id: 'map', color: '#ff5a1f', font: 'Rakkas', wall: '#6d63a8', roof: 'none',
    sign: ['أنا معها', 'I’m With Her'], title: ['أنا معها', 'I’m With Her'],
    who: ['مع فريق جمرة، لمؤسسة سبارك', 'With the Jamra team, for the Spark foundation'],
    text: ['خريطة لغزة بالليل لحملة الـ16 يوم ضد العنف ضد المرأة. كل واحد قال «أنا معها» ضوّى جزء منها، لحد ما ضوّت كلها.', 'A night map of Gaza for the 16 Days campaign against violence against women. Each person who said “I’m with her” lit a part, until all of it was lit.'],
    tech: 'Three.js, Supabase Realtime', link: 'https://16daysmap.sparkgaza.org', open: ['شوف الخريطة', 'See the map'] },
];

const STORY = [
  ['أنا أحمد، طالب سنة تانية هندسة أنظمة حاسوب بجامعة الأزهر في غزة، ومعدلي امتياز.', 'I’m Ahmed, a second-year computer systems engineering student at Al-Azhar University in Gaza, with an excellent grade average.'],
  ['أغلب شغلي بيبدأ من مشكلة عند حدا بعرفه. الصيدلية بدها جرد، والمحل بده فواتير، والمدرسة بدها مكان لأوراقها. بقعد معهم، بفهم كيف بيشتغلوا، وببني إشي بيستعملوه كل يوم.', 'Most of my work starts with a problem someone I know has. The pharmacy needs stock counts, the shop needs invoices, the school needs a place for its worksheets. I learn how they work, then build something they can use every day.'],
  ['النت عنّا مش مضمون، عشان هيك بخلّي تطبيقاتي تشتغل بدونه. وبهتم بأمن تطبيقات الويب، لأن الناس حاطّة فيها مصاريها وبياناتها.', 'The internet here is not guaranteed, so I make my apps work without it. I also care about web application security, because people trust these apps with their money and their data.'],
  ['وبعيد عن الكود، بحب هندسة السيارات وتصليح الهاردوير.', 'Away from code, I love cars and repairing hardware.'],
];
const FACTS = [
  [['الدراسة', 'Studying'], ['هندسة أنظمة حاسوب، سنة تانية', 'Computer systems engineering, year two']],
  [['الجامعة', 'University'], ['جامعة الأزهر، غزة', 'Al-Azhar University, Gaza']],
  [['المعدل', 'Grades'], ['امتياز', 'Excellent']],
  [['اللغات', 'Languages'], ['العربية والإنجليزية', 'Arabic and English']],
  [['الفريق', 'Team'], ['جمرة', 'Jamra']],
];
const TOOLS = [
  [['واجهات', 'Interfaces'], 'JavaScript, React, HTML, CSS, Tailwind, Three.js'],
  [['بيانات وسيرفرات', 'Data and servers'], 'Supabase, PostgreSQL, IndexedDB, Node.js, Cloudflare Workers'],
  [['موبايل', 'Mobile'], 'PWA, Capacitor, Kotlin, Android'],
  [['كمان', 'Also'], ['Python، Git، GitHub Actions، وأدوات الذكاء الاصطناعي', 'Python, Git, GitHub Actions and AI tools']],
];

// The big words that slide past between the street and the posters, one list per row.
const BAND = [
  [['تطبيقات', 'Apps'], ['مواقع', 'Websites'], ['متاجر', 'Stores'], ['أنظمة بيع', 'Point of sale']],
  [['بدون نت', 'Works offline'], ['تصميم', 'Design'], ['أندرويد', 'Android'], ['لوحات تحكم', 'Dashboards']],
];
