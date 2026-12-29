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
  badge: ['باجة أحمد. اسحبها، أو اكبس عليها لتقلبها.', 'Ahmed’s badge. Pull it, or press it to turn it over.'],
  badgeTitle: ['مهندس أنظمة حاسوب', 'Computer systems engineer'],
  badgeStudy: ['جامعة الأزهر، غزة', 'Al-Azhar University, Gaza'],
  badgeScan: ['صوّر الكود وافتح الموقع', 'Scan to open this site'],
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
  { id: 'net', color: '#5b4be0', font: 'Marhey', wall: '#7f86bd', roof: 'tank',
    sign: ['شبكة البيت', 'Home Network'], title: ['لوحة شبكة البيت', 'Home Network Dashboard'],
    who: ['أداة مجانية ومفتوحة', 'A free, open source tool'],
    text: ['صفحة وحدة بتقلك كيف النت عندك: علامة من 100، والسرعة، والانقطاعات، ومين متصل على الشبكة.', 'One page that tells you how your internet is doing: a score out of 100, speed, outages, and who is on your network.'],
    tech: 'Python, JavaScript, Windows', link: 'https://github.com/ahmadmoh-911/home-network-dashboard', open: ['شوفه على GitHub', 'See it on GitHub'] },
  { id: 'sound', color: '#e8590c', font: 'Lalezar', wall: '#a88a86', roof: 'laundry', win: ['sound-2', 'sound-d', 'sound-3'],
    sign: ['مركز الصوت', 'SoundHub'], title: ['مركز الصوت', 'SoundHub'],
    who: ['تطبيق أندرويد مجاني', 'A free Android app'],
    text: ['كل سماعة أو سبيكر إله إعدادات صوت خاصة فيه، وبتتفعّل لحالها أول ما تشبكه.', 'Every headphone and speaker gets its own sound settings, switched on by themselves the moment it connects.'],
    tech: 'Kotlin, Jetpack Compose, Bluetooth', link: 'https://github.com/ahmadmoh-911/SoundHub', open: ['شوفه على GitHub', 'See it on GitHub'] },
  { id: 'laptop', color: '#1d62d0', font: 'Rakkas', wall: '#8f7fb4', roof: 'rooms', win: ['laptop-w'],
    sign: ['فحص اللابتوب', 'Laptop Checker'], title: ['فحص اللابتوب', 'Laptop Checker'],
    who: ['أداة مجانية ومفتوحة', 'A free, open source tool'],
    text: ['بيفحص اللابتوب المستعمل قبل ما تدفع، وبيشرحلك حالة كل قطعة بالعربي، وبيعطيك علامة من 100.', 'Checks a used laptop before you pay for it, explains the state of every part in Arabic, and gives it a score out of 100.'],
    tech: 'PowerShell, JavaScript, Windows', link: 'https://github.com/ahmadmoh-911/laptop-checker', open: ['شوفه على GitHub', 'See it on GitHub'] },
  { id: 'map', color: '#ff5a1f', font: 'Rakkas', wall: '#6d63a8', roof: 'none',
    sign: ['أنا معها', 'I’m With Her'], title: ['أنا معها', 'I’m With Her'],
    who: ['مع فريق جمرة، لمؤسسة سبارك', 'With the Jamra team, for the Spark foundation'],
    text: ['خريطة لغزة بالليل لحملة الـ16 يوم ضد العنف ضد المرأة. كل واحد قال «أنا معها» ضوّى جزء منها، لحد ما ضوّت كلها.', 'A night map of Gaza for the 16 Days campaign against violence against women. Each person who said “I’m with her” lit a part, until all of it was lit.'],
    tech: 'Three.js, Supabase Realtime', link: 'https://16daysmap.sparkgaza.org', open: ['شوف الخريطة', 'See the map'] },
];

const STORY = [
  ['أنا أحمد، بدرس هندسة أنظمة حاسوب بجامعة الأزهر بغزة بمعدل امتياز. ببني تطبيقات بتشتغل عند ناس حقيقيين، وبتضل واقفة على رجليها.', 'I’m Ahmed. I study computer systems engineering at Al-Azhar University in Gaza, with an excellent grade average. I build apps that real people use, and that stay on their feet.'],
  ['بنيت نظام لصيدلية أبوي، ومنصة لمدرسة خاصة، وتطبيقات لمتاجر، و«أنا معها» مع مؤسسة سبارك. كل واحد بلّش من مشكلة شفتها قدامي، مش من فكرة عالورق.', 'I built a system for my father’s pharmacy, a platform for a private school, apps for shops, and “I’m With Her” with the Spark foundation. Each one started from a problem I saw in front of me, not from an idea on paper.'],
  ['بمسك المشروع من أوله لآخره: قاعدة البيانات، السيرفر، والواجهة اللي بتكبس عليها. وببنيه لظروفنا، فنظام الصيدلية ونظام المحل بيضلوا شغالين حتى لو النت قاطع.', 'I take a project from start to finish: the database, the server, and the screen you tap. And I build for our conditions, so the pharmacy and shop systems keep working even when the internet is down.'],
  ['ولأني بعرف كيف بيفكر المخترق، الحماية عندي جزء من التطبيق من أول يوم: ببيوتي زون كل محل بيعدّل اللي إله بس، وبستور هاب أكواد التفعيل ما بتنحفظ مكشوفة.', 'And because I know how an attacker thinks, protection is part of the app from day one: in Beauty Zone each shop can change only what is its own, and in Store Hub activation codes are never stored in the open.'],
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
  net: {
    why: ['لما النت يعلّق، ما بتعرف المشكلة من وين: من الراوتر، من الوايفاي، ولا من الشركة. هاي اللوحة بتقيس كل واحد لحاله.', 'When the internet stalls, you cannot tell where the problem is: the router, the Wi-Fi or the provider. This dashboard measures each one on its own.'],
    does: [
      ['علامة من 100 لصحة الشبكة، محسوبة من سرعة الاستجابة وفقد البيانات والانقطاعات وقوة الإشارة.', 'A network score out of 100, worked out from response time, lost data, outages and signal strength.'],
      ['سجل بكل انقطاع: متى بلّش وقديش ضل.', 'A log of every outage: when it began and how long it lasted.'],
      ['كل الأجهزة المتصلة بأسماء إنت بتختارها، وعلامة «جديد» على أي جهاز غريب.', 'Every connected device under a name you choose, with a “new” mark on any stranger.'],
      ['فحص سرعة بكبسة، وبتقدر تفتح اللوحة من الجوال.', 'A one-tap speed test, and you can open the dashboard from your phone.'],
    ],
    pics: ["net-1", "net-2", "net-3"],
  },
  sound: {
    why: ['الإعداد اللي بيطلع حلو عالسماعة بيطلع مش مزبوط عالسبيكر. فبدل ما تعدّل كل مرة، التطبيق بيتذكر لكل جهاز إعداداته.', 'What sounds good on earphones sounds wrong on a speaker. Instead of adjusting it every time, the app remembers the settings for each device.'],
    does: [
      ['معادل صوت وبيز وصوت محيطي لكل جهاز لحاله، ومعهم قوالب جاهزة.', 'Equalizer, bass and surround for each device, with ready presets.'],
      ['أول ما تشبك السماعة، إعداداتها بتشتغل لحالها.', 'The moment you connect, that device’s settings switch on by themselves.'],
      ['البطارية وآخر اتصال وقديش استعملت كل جهاز.', 'Battery, last connection and how much you used each device.'],
    ],
    pics: ["sound-d", "sound-2", "sound-3"],
  },
  laptop: {
    why: ['لما تشتري لابتوب مستعمل، بتعتمد على كلام البايع. هاي الأداة بتقرأ الأرقام من الجهاز نفسه وبتقارنها باللي انحكالك.', 'Buying a used laptop means trusting the seller’s word. This tool reads the numbers from the machine itself and compares them with what you were told.'],
    does: [
      ['بتقرأ المعالج والرام وكرت الشاشة، وصحة الهارد والبطارية، وتفعيل الويندوز.', 'Reads the processor, memory and graphics card, the health of the disk and battery, and Windows activation.'],
      ['فحوصات بإيدك للكيبورد والشاشة والسماعات والمايك والكاميرا.', 'Hands-on tests for the keyboard, screen, speakers, microphone and camera.'],
      ['قائمة من 16 نقطة لفحص الجسم قبل ما تستلم.', 'A 16-point list for checking the body before you take it.'],
      ['بتشتغل بدون تنزيل وبدون نت، وما بتبعت إشي لبرا الجهاز.', 'Runs with no installation and no internet, and sends nothing off the machine.'],
    ],
    pics: ["laptop-1", "laptop-parts", "laptop-hands"],
  },
  map: {
    why: ['حملة الـ16 يوم ضد العنف ضد المرأة كانت بدها إشي الناس تشارك فيه، مش بس تتفرج عليه.', 'The 16 Days campaign against violence against women needed something people could take part in, not only look at.'],
    does: [
      ['خريطة غزة مقسومة لـ1200 قطعة، والضو بيكبر من النص لبرا.', 'The map of Gaza is cut into 1,200 pieces, and the light grows from the middle out.'],
      ['كل واحد قال «أنا معها» بصوته ضوّى جزء، والكل شافه بنفس اللحظة.', 'Each person who said “I’m with her” aloud lit a part, and everyone saw it at the same moment.'],
      ['لوحة تحكم محمية فيها الأرقام وتوقع آخر الحملة.', 'A protected dashboard with the numbers and a forecast for the end of the campaign.'],
    ],
    pics: ["map-m"],
  },
};
