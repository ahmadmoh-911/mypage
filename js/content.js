// All the words and projects of the site. Edit here; the page rebuilds itself from this file.
// Each text is [Arabic, English].
const TEXT = {
  name: ['أحمد المصري', 'Ahmed El-Masri'],
  skip: ['تخطَّ الشارع إلى «عنّي»', 'Skip the street, go to About'],
  navWork: ['المشاريع', 'Projects'],
  navDesign: ['التصاميم', 'Design'],
  navAbout: ['عنّي', 'About'],
  navContact: ['تواصل', 'Contact'],
  lead: ['أمن سيبراني، شبكات، وأنظمة كاملة. بعرف كيف الإشي بينكسر، فببنيه صح. انزل وامشِ معي بالشارع وشوف شغلي.', 'Cybersecurity, networks and complete systems. I know how things break, so I build them right. Scroll to walk down the street and see my work.'],
  powerOn: { dark: ['ولّع الشارع', 'Light up the street'], light: ['افتح المحلات', 'Open the shops'] },
  powerOff: { dark: ['طفّي الشارع', 'Lights off'], light: ['سكّر المحلات', 'Close the shops'] },
  theme: { dark: ['حوّل لنهار', 'Switch to day'], light: ['حوّل لليل', 'Switch to night'] },
  postersTitle: ['حيطة جمرة', 'The Jamra wall'],
  postersText: ['بوسترات من حملة «كذبة التسويق الرقمي» اللي اشتغلناها بفريق جمرة. اكبس على أي بوستر لتكبّره.', 'Posters from “The Digital Marketing Lie”, a campaign we made as the Jamra team. Tap a poster to enlarge it.'],
  poster: ['بوستر', 'Poster'],
  enter: ['ادخل المحل', 'Step inside'],
  leave: ['ارجع للشارع', 'Back to the street'],
  nextShop: ['المحل الجاي', 'Next shop'],
  why: ['ليش انعمل', 'Why it was made'],
  does: ['شو بيعمل', 'What it does'],
  browse: ['قلّب البوسترات', 'Browse the posters'],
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
  { id: 'store', color: '#c8102e', font: 'Rakkas', wall: '#a07fa8', roof: 'rooms',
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
  { id: 'map', color: '#ff5a1f', font: 'Rakkas', wall: '#6d63a8', roof: 'none',
    sign: ['أنا معها', 'I’m With Her'], title: ['أنا معها', 'I’m With Her'],
    who: ['مع فريق جمرة، لمؤسسة سبارك', 'With the Jamra team, for the Spark foundation'],
    text: ['خريطة لغزة بالليل لحملة الـ16 يوم ضد العنف ضد المرأة. كل واحد قال «أنا معها» ضوّى جزء منها، لحد ما ضوّت كلها.', 'A night map of Gaza for the 16 Days campaign against violence against women. Each person who said “I’m with her” lit a part, until all of it was lit.'],
    tech: 'Three.js, Supabase Realtime', link: 'https://16daysmap.sparkgaza.org', open: ['شوف الخريطة', 'See the map'] },
];

const STORY = [
  ['أنا أحمد. بشتغل بالأمن السيبراني والشبكات، وببني أنظمة كاملة من قاعدة البيانات للشاشة.', 'I’m Ahmed. I work in cybersecurity and networking, and I build complete systems, from the database to the screen.'],
  ['بعرف كيف الموقع بينخترق، وعشان هيك بعرف كيف ينحمى. بشتغل على Kali Linux ومعه Burp Suite: بمسك الطلب قبل ما يوصل السيرفر، بغيّر فيه، وبشوف وين التطبيق بيصدّق إشي ما لازم يصدّقه. وبثغرات SQL Injection بوصل من حقل عادي بالصفحة لقاعدة البيانات اللي وراها، وبسكّر الثغرة من أصلها. وكل فحص بيكون بإذن صاحب الموقع.', 'I know how a website gets broken into, and that is how I know how to protect it. I work with Kali Linux and Burp Suite: I catch a request before it reaches the server, change it, and look for the place where the app trusts something it should not. With SQL injection I go from an ordinary field on the page to the database behind it, then close the hole at its root. Every test is done with the owner’s permission.'],
  ['وبالشبكات بشوف الصورة كاملة: كيف الأجهزة بتحكي مع بعض، شو بيمرق بينها، ووين ممكن حدا يدخل. الموقع آخر طبقة بس، والحماية بتبدأ من تحتها.', 'In networking I look at the whole picture: how devices talk to each other, what passes between them, and where someone could get in. The website is only the top layer. Protection starts below it.'],
  ['وهالخبرة داخلة بكل إشي ببنيه، من نظام صيدلية لمنصة مدرسة لمتجر إلكتروني: صلاحيات مكتوبة جوا قاعدة البيانات، وأكواد ما بتنحفظ مكشوفة، وتطبيقات بتضل شغّالة والنت قاطع.', 'That experience goes into everything I build, from a pharmacy system to a school platform to an online store: permissions written inside the database, codes that are never stored in the open, and apps that keep working when the internet is down.'],
  ['وإيدي بالهاردوير كمان: بفك وبصلّح الأجهزة، وبحب هندسة السيارات. بدي أفهم كل إشي من جوا.', 'I am hands-on with hardware too: I open devices up and repair them, and I love car engineering. I want to understand everything from the inside.'],
];
const FACTS = [
  [['المجال', 'Field'], ['أمن سيبراني، شبكات، وتطوير أنظمة', 'Cybersecurity, networking and systems development']],
  [['الدراسة', 'Studying'], ['هندسة أنظمة حاسوب، جامعة الأزهر، غزة', 'Computer systems engineering, Al-Azhar University, Gaza']],
  [['السنة والمعدل', 'Year and grades'], ['سنة تانية، امتياز', 'Year two, excellent']],
  [['اللغات', 'Languages'], ['العربية والإنجليزية', 'Arabic and English']],
  [['الفريق', 'Team'], ['جمرة', 'Jamra']],
];
const TOOLS = [
  [['اختراق وحماية المواقع', 'Web hacking and defence'], 'Kali Linux, Burp Suite, SQL Injection'],
  [['شبكات وأنظمة', 'Networks and systems'], 'TCP/IP, DNS, HTTP/HTTPS, Linux'],
  [['بيانات وسيرفرات', 'Data and servers'], 'PostgreSQL, Supabase, Node.js, Cloudflare Workers, IndexedDB'],
  [['واجهات', 'Interfaces'], 'JavaScript, React, HTML, CSS, Tailwind, Three.js'],
  [['موبايل', 'Mobile'], 'PWA, Capacitor, Kotlin, Android'],
  [['كمان', 'Also'], ['Python، Git، GitHub Actions، أدوات الذكاء الاصطناعي، وصيانة الهاردوير', 'Python, Git, GitHub Actions, AI tools and hardware repair']],
];

// The big words that slide past between the street and the posters, one list per row.
const BAND = [
  [['أمن سيبراني', 'Cybersecurity'], ['شبكات', 'Networks'], ['أنظمة', 'Systems'], ['تطبيقات', 'Apps']],
  [['Kali Linux', 'Kali Linux'], ['مواقع', 'Websites'], ['SQL Injection', 'SQL Injection'], ['تصميم', 'Design']],
];

// What you read after walking into a shop: why it was needed, what it does, and which pictures hang inside.
const ROOMS = {
  pharmacy: {
    why: ['الصيدلية فيها أصناف كثيرة، وكل صنف إله أكثر من دفعة وتاريخ صلاحية. والنت بيقطع. فكان لازم كل إشي يشتغل من الجهاز نفسه.', 'A pharmacy holds many items, and every item has several batches with different expiry dates. The internet also drops. So everything had to run on the device itself.'],
    does: [
      ['بيع سريع بالبحث بالاسم أو بمسح الباركود بالكاميرا.', 'Fast sales by searching a name or scanning a barcode with the camera.'],
      ['كل دفعة إلها كميتها وتاريخ صلاحيتها، وفي تنبيهات للنواقص والصلاحية.', 'Every batch has its own quantity and expiry date, with alerts for low stock and expiry.'],
      ['حسابات الموردين والديون بمكان واحد.', 'Suppliers and debts in one place.'],
      ['البيانات محفوظة على الجهاز، فالبيع ما بيوقف لما يقطع النت.', 'Data lives on the device, so sales never stop when the connection does.'],
    ],
    pics: ["pharmacy-1", "pharmacy-2", "pharmacy-3"],
  },
  store: {
    why: ['محل ملابس بده يعرف شو عنده، وشو باع، وقديش ربح فعلاً. مش بس قديش دخل عالصندوق.', 'A clothing shop needs to know what it has, what it sold, and what it really earned. Not only what went into the drawer.'],
    does: [
      ['نقطة بيع بمسح الباركود، وفاتورة لكل عملية.', 'Point of sale with barcode scanning and an invoice for every sale.'],
      ['الربح محسوب من تكلفة الشراء لكل قطعة.', 'Profit worked out from what each item cost to buy.'],
      ['تقارير لليوم والأسبوع والشهر، وبتطلع PDF.', 'Reports by day, week and month, exported as PDF.'],
      ['نسخة احتياطية على Google Drive صاحب المحل، وبيانات المحل ما بتمر على سيرفري.', 'Backups go to the owner’s own Google Drive. The shop’s data never passes through my server.'],
    ],
    pics: ["store-1", "store-2", "store-3"],
  },
  beauty: {
    why: ['المتجر بيبيع من أكثر من محل مورّد، وكل محل أسعاره وبضاعته بتتغير. فكان لازم المحل نفسه هو اللي يحدّث.', 'The store sells from several supplier shops, and each one’s prices and stock keep changing. So the shops had to do the updating themselves.'],
    does: [
      ['كل محل بيدخل باسمه، وبيعدّل أسعاره وتوفّر بضاعته بس.', 'Each shop logs in and can change only its own prices and stock.'],
      ['الموقع بياخد أرخص سعر متوفر لحاله، بدون ما حدا يكتبه.', 'The site picks the cheapest available price by itself.'],
      ['الحماية مكتوبة جوا قاعدة البيانات نفسها، مش بس بالشاشة.', 'The security rules live in the database itself, not only on the screen.'],
      ['نسخة احتياطية تلقائية كل ليلة.', 'An automatic backup every night.'],
    ],
    pics: ["beauty-w", "beauty-d"],
  },
  sanabel: {
    why: ['الأوراق والواجبات محتاجة مكان واحد مرتب لكل صف، والطالب مش دايماً عنده نت.', 'Worksheets and homework need one tidy place for every class, and students do not always have internet.'],
    does: [
      ['صفحة لكل صف: واجبات بموعد تسليم، وأوراق عمل، وصور.', 'A page for every class: homework with due dates, worksheets and photos.'],
      ['الورقة اللي انفتحت مرة بتنحفظ على الجهاز وبتفتح بدون نت.', 'A sheet opened once is saved on the device and opens offline.'],
      ['إعلانات للمدرسة أو لصف واحد، مع إشعارات.', 'News for the whole school or one class, with notifications.'],
      ['بطاقة عضوية لكل طالب ومعلم.', 'A membership card for every student and teacher.'],
    ],
    pics: ["sanabel-1", "sanabel-2", "sanabel-3"],
  },
  map: {
    why: ['حملة الـ16 يوم ضد العنف ضد المرأة كانت بدها إشي الناس تشارك فيه، مش بس تتفرج عليه.', 'The 16 Days campaign against violence against women needed something people could take part in, not only look at.'],
    does: [
      ['خريطة غزة مقسومة لـ1200 قطعة، والضو بيكبر من النص لبرا.', 'The map of Gaza is cut into 1,200 pieces, and the light grows from the middle out.'],
      ['كل واحد قال «أنا معها» بصوته ضوّى جزء، والكل شافه بنفس اللحظة.', 'Each person who said “I’m with her” aloud lit a part, and everyone saw it at the same moment.'],
      ['لوحة تحكم محمية فيها الأرقام وتوقع آخر الحملة.', 'A protected dashboard with the numbers and a forecast for the end of the campaign.'],
    ],
    pics: ["map-w"],
  },
};
