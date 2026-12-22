// Bilingual content for Half Light — a fictional production house.
// Every string is { en, ar }; Arabic is written to be read, not transliterated.

export const brand = {
  name: 'Half Light',
  tagline: { en: 'Film & commercial production', ar: 'إنتاج أفلام وإعلانات' },
  places: { en: 'Lisbon · London · Est. 2012', ar: 'لشبونة · لندن · منذ 2012' },
}

export const nav = [
  { id: 'work', en: 'Work', ar: 'الأعمال' },
  { id: 'services', en: 'Services', ar: 'الخدمات' },
  { id: 'studio', en: 'Studio', ar: 'الاستوديو' },
  { id: 'team', en: 'Team', ar: 'الفريق' },
  { id: 'contact', en: 'Contact', ar: 'تواصل' },
]

export const ui = {
  menu: { en: 'Menu', ar: 'القائمة' },
  close: { en: 'Close', ar: 'إغلاق' },
  playReel: { en: 'Play showreel', ar: 'شغّل الشو ريل' },
  reel: { en: 'Showreel 2025', ar: 'شو ريل 2025' },
  reelRuntime: { en: '2:14', ar: '2:14' },
  reelNote: {
    en: 'Demo reel — AI-generated stills, no footage',
    ar: 'ريل تجريبي — لقطات مولّدة بالذكاء الاصطناعي، بلا فيديو',
  },
  pause: { en: 'Pause', ar: 'إيقاف' },
  play: { en: 'Play', ar: 'تشغيل' },
  next: { en: 'Next frame', ar: 'اللقطة التالية' },
  prev: { en: 'Previous frame', ar: 'اللقطة السابقة' },
  allWork: { en: 'All work', ar: 'كل الأعمال' },
  viewProject: { en: 'View project', ar: 'افتح المشروع' },
  client: { en: 'Client', ar: 'العميل' },
  year: { en: 'Year', ar: 'السنة' },
  format: { en: 'Format', ar: 'الصيغة' },
  role: { en: 'Role', ar: 'الدور' },
  runtime: { en: 'Runtime', ar: 'المدة' },
  credits: { en: 'Credits', ar: 'الاعتمادات' },
  approach: { en: 'Approach', ar: 'المقاربة' },
  sendBrief: { en: 'Send the brief', ar: 'أرسل الموجز' },
  scroll: { en: 'Scroll', ar: 'انزل' },
  demoForm: {
    en: 'Demo form — nothing is sent and no data is stored.',
    ar: 'فورم تجريبي — لا يُرسل شيء ولا تُحفظ أي بيانات.',
  },
  sent: {
    en: 'This is a demo. Nothing was sent — but this is exactly how the brief would land with the studio.',
    ar: 'ده نموذج تجريبي، لم يُرسل شيء — لكن هكذا بالضبط كان الموجز هيوصل للاستوديو.',
  },
  required: { en: 'Required', ar: 'مطلوب' },
  theme: { en: 'Theme', ar: 'المظهر' },
  lang: { en: 'Language', ar: 'اللغة' },
}

export const hero = {
  eyebrow: { en: 'A production house for films and commercials', ar: 'بيت إنتاج للأفلام والإعلانات' },
  lines: [
    { en: 'Films that', ar: 'أفلام' },
    { en: 'hold the light.', ar: 'تحفظ الضوء.' },
  ],
  lede: {
    en: 'We direct, shoot and finish films for brands that want to be remembered — and for filmmakers who want the frame to hold.',
    ar: 'نُخرج ونصوّر ونُنهي أفلامًا لعلامات تريد أن تُذكر، ولمخرجين يريدون للكادر أن يصمد.',
  },
  meta: [
    { label: { en: 'Direction', ar: 'إخراج' }, value: { en: 'Treatment to final cut', ar: 'من الفكرة للنسخة النهائية' } },
    { label: { en: 'Production', ar: 'إنتاج' }, value: { en: 'One producer owns the day', ar: 'منتج واحد مسؤول عن يوم التصوير' } },
    { label: { en: 'Post', ar: 'مونتاج' }, value: { en: 'Edit, colour, sound', ar: 'مونتاج، تصحيح ألوان، صوت' } },
  ],
}

export const marquee = {
  en: ['TV commercials', 'Branded films', 'Social campaigns', 'Short films', 'Music films', 'Documentary'],
  ar: ['إعلانات تلفزيونية', 'أفلام علامات', 'حملات سوشيال', 'أفلام قصيرة', 'أفلام غنائية', 'أفلام وثائقية'],
}

export const manifesto = {
  index: '01',
  label: { en: 'The studio', ar: 'الاستوديو' },
  title: {
    en: 'We work in the hour when the sun is low and the colour goes warm.',
    ar: 'نعمل في الساعة التي تنخفض فيها الشمس ويصير اللون دافئًا.',
  },
  body: {
    en: 'Half Light is a small production house with a stage in Lisbon and a crew in London. We take on a handful of films a year — television commercials, branded films, social campaigns and the occasional short — and we keep the same people on them from the first treatment to the final mix. No handing off, no disappearing acts.',
    ar: '«هاف لايت» بيت إنتاج صغير له استوديو في لشبونة وفريق في لندن. نعمل عددًا محدودًا من الأفلام كل عام: إعلانات تلفزيونية، أفلام علامات، حملات سوشيال، وبعض الأفلام القصيرة. ونُبقي نفس الأشخاص على المشروع من أول معالجة حتى المكساج النهائي. لا تسليم لأطراف أخرى، ولا اختفاء بعد التصوير.',
  },
  stats: [
    { value: '142', label: { en: 'Films delivered', ar: 'فيلمًا منجزًا' } },
    { value: '19', label: { en: 'Countries shot in', ar: 'دولة صوّرنا فيها' } },
    { value: '13', label: { en: 'Years in production', ar: 'عامًا في الإنتاج' } },
    { value: '8', label: { en: 'Festival selections', ar: 'اختيارًا في مهرجانات' } },
  ],
}

export const work = {
  index: '02',
  label: { en: 'Selected work', ar: 'أعمال مختارة' },
  title: { en: 'Recent films', ar: 'أفلام حديثة' },
  filters: [
    { id: 'all', en: 'All work', ar: 'الكل' },
    { id: 'tvc', en: 'Commercials', ar: 'إعلانات' },
    { id: 'branded', en: 'Branded films', ar: 'أفلام علامات' },
    { id: 'social', en: 'Social', ar: 'سوشيال' },
    { id: 'short', en: 'Short films', ar: 'أفلام قصيرة' },
  ],
}

export const projects = [
  {
    id: 'amber-hours',
    category: 'tvc',
    image: '/img/w-perfume.jpg',
    title: { en: 'Amber Hours', ar: 'ساعات العنبر' },
    client: { en: 'Aurore — fragrance house', ar: 'أورور — دار عطور' },
    year: '2025',
    format: { en: 'TV commercial · 45"', ar: 'إعلان تلفزيوني · 45 ثانية' },
    role: { en: 'Direction · Production', ar: 'إخراج · إنتاج' },
    runtime: { en: '45 sec', ar: '45 ثانية' },
    synopsis: {
      en: 'One unbroken minute in a house that keeps the afternoon. We shot on the cliffs above Ericeira with the sun as the only key light and no fill — the bottle holds the horizon, and the horizon does the selling.',
      ar: 'دقيقة واحدة بلا قطع في بيت يحتفظ بالعصر. صوّرنا فوق منحدرات إريسيرا والشمس هي مصدر الضوء الوحيد، بلا إضاءة تعويضية — الزجاجة تحمل الأفق، والأفق يقوم بالبيع.',
    },
    credits: [
      { role: { en: 'Director', ar: 'المخرج' }, name: 'Duarte Salema' },
      { role: { en: 'Cinematography', ar: 'التصوير' }, name: 'Tomás Ferreira' },
      { role: { en: 'Editor', ar: 'المونتاج' }, name: 'Nadia Haddad' },
      { role: { en: 'Producer', ar: 'الإنتاج' }, name: 'Rui Marques' },
    ],
  },
  {
    id: 'long-way-home',
    category: 'branded',
    image: '/img/w-car.jpg',
    title: { en: 'Long Way Home', ar: 'طريق طويل للبيت' },
    client: { en: 'Kestrel Motors', ar: 'كيستريل موتورز' },
    year: '2024',
    format: { en: 'Branded film · 3:20', ar: 'فيلم علامة · 3:20' },
    role: { en: 'Direction · Production · Colour', ar: 'إخراج · إنتاج · تصحيح ألوان' },
    runtime: { en: '3 min 20 sec', ar: '3 دقائق و20 ثانية' },
    synopsis: {
      en: 'A driver takes the long road across the Alentejo because the short one ends too soon. Four days, one car, ninety kilometres of dust — and a grade built around the last twenty minutes of daylight.',
      ar: 'سائق يختار الطريق الطويل عبر ألينتيخو لأن الطريق القصير ينتهي سريعًا. أربعة أيام، سيارة واحدة، وتسعون كيلومترًا من التراب — وتصحيح ألوان مبني على آخر عشرين دقيقة من ضوء النهار.',
    },
    credits: [
      { role: { en: 'Director', ar: 'المخرج' }, name: 'Duarte Salema' },
      { role: { en: 'Cinematography', ar: 'التصوير' }, name: 'Tomás Ferreira' },
      { role: { en: 'Colourist', ar: 'تصحيح الألوان' }, name: 'Nadia Haddad' },
      { role: { en: 'Producer', ar: 'الإنتاج' }, name: 'Rui Marques' },
    ],
  },
  {
    id: 'linen-season',
    category: 'social',
    image: '/img/w-fashion.jpg',
    title: { en: 'Linen Season', ar: 'موسم الكتان' },
    client: { en: 'Maren Atelier', ar: 'مارين أتولييه' },
    year: '2025',
    format: { en: 'Social campaign · 6 × 9:16', ar: 'حملة سوشيال · 6 مقاطع 9:16' },
    role: { en: 'Production · Edit', ar: 'إنتاج · مونتاج' },
    runtime: { en: '6 × 22 sec', ar: '6 × 22 ثانية' },
    synopsis: {
      en: 'Six vertical films shot in one afternoon on the stage, all from a single soft source so the linen keeps its weight on a phone screen. Cut for sound-off first, then finished with sound.',
      ar: 'ستة أفلام رأسية صُوّرت في عصر واحد على الاستوديو، بمصدر ضوء ناعم واحد حتى يحتفظ الكتان بثقله على شاشة الهاتف. مُونتجت لتُفهم بلا صوت، ثم أُنهيت بالصوت.',
    },
    credits: [
      { role: { en: 'Director', ar: 'المخرج' }, name: 'Duarte Salema' },
      { role: { en: 'Cinematography', ar: 'التصوير' }, name: 'Tomás Ferreira' },
      { role: { en: 'Editor', ar: 'المونتاج' }, name: 'Nadia Haddad' },
      { role: { en: 'Producer', ar: 'الإنتاج' }, name: 'Rui Marques' },
    ],
  },
  {
    id: 'two-chairs',
    category: 'short',
    image: '/img/w-short.jpg',
    title: { en: 'Two Chairs', ar: 'كرسيان' },
    client: { en: 'Original short', ar: 'فيلم قصير أصلي' },
    year: '2024',
    format: { en: 'Short film · 14:00', ar: 'فيلم قصير · 14 دقيقة' },
    role: { en: 'Full production', ar: 'إنتاج كامل' },
    runtime: { en: '14 min', ar: '14 دقيقة' },
    synopsis: {
      en: 'A brother and a sister meet to divide a flat and end up dividing the afternoon instead. Shot in a single room over six hours of real light, with a two-person crew.',
      ar: 'أخ وأخته يتقابلان لتقسيم شقة، فينتهي بهما الأمر بتقسيم العصر نفسه. صُوّر في غرفة واحدة على مدى ست ساعات من ضوء حقيقي، بفريق من شخصين.',
    },
    credits: [
      { role: { en: 'Director', ar: 'المخرج' }, name: 'Duarte Salema' },
      { role: { en: 'Cinematography', ar: 'التصوير' }, name: 'Tomás Ferreira' },
      { role: { en: 'Editor', ar: 'المونتاج' }, name: 'Nadia Haddad' },
      { role: { en: 'Sound', ar: 'الصوت' }, name: 'Inês Rocha' },
    ],
  },
  {
    id: 'first-pour',
    category: 'tvc',
    image: '/img/w-food.jpg',
    title: { en: 'First Pour', ar: 'أول صبّة' },
    client: { en: 'Sable & Oak — distillers', ar: 'سيبل آند أوك — تقطير' },
    year: '2025',
    format: { en: 'TV commercial · 30"', ar: 'إعلان تلفزيوني · 30 ثانية' },
    role: { en: 'Direction · Post', ar: 'إخراج · مونتاج' },
    runtime: { en: '30 sec', ar: '30 ثانية' },
    synopsis: {
      en: 'Thirty seconds on the moment a bottle becomes a drink. High-speed pour, one hard rim light, and a sound design built from the glass rather than the music.',
      ar: 'ثلاثون ثانية عن اللحظة التي تتحول فيها الزجاجة إلى شراب. صبّة عالية السرعة، وضوء حافة واحد قوي، وتصميم صوتي مبني على الزجاج لا على الموسيقى.',
    },
    credits: [
      { role: { en: 'Director', ar: 'المخرج' }, name: 'Duarte Salema' },
      { role: { en: 'Cinematography', ar: 'التصوير' }, name: 'Tomás Ferreira' },
      { role: { en: 'Editor', ar: 'المونتاج' }, name: 'Nadia Haddad' },
      { role: { en: 'Sound', ar: 'الصوت' }, name: 'Inês Rocha' },
    ],
  },
  {
    id: 'dust-and-distance',
    category: 'branded',
    image: '/img/w-sport.jpg',
    title: { en: 'Dust & Distance', ar: 'غبار ومسافة' },
    client: { en: 'Nord & Field — outdoor', ar: 'نورد آند فيلد — معدات خارجية' },
    year: '2023',
    format: { en: 'Brand film · 2:10', ar: 'فيلم علامة · 2:10' },
    role: { en: 'Direction · Production', ar: 'إخراج · إنتاج' },
    runtime: { en: '2 min 10 sec', ar: 'دقيقتان و10 ثوان' },
    synopsis: {
      en: 'A runner, a dirt road and ninety minutes of usable light. We chased the sun with a gimbal and a long lens and let the dust do the rest.',
      ar: 'عدّاءة، طريق ترابي، وتسعون دقيقة من ضوء صالح للتصوير. لاحقنا الشمس بجيمبال وعدسة طويلة، وتركنا الغبار يكمل المشهد.',
    },
    credits: [
      { role: { en: 'Director', ar: 'المخرج' }, name: 'Duarte Salema' },
      { role: { en: 'Cinematography', ar: 'التصوير' }, name: 'Tomás Ferreira' },
      { role: { en: 'Editor', ar: 'المونتاج' }, name: 'Nadia Haddad' },
      { role: { en: 'Producer', ar: 'الإنتاج' }, name: 'Rui Marques' },
    ],
  },
]

export const reel = {
  frames: [
    { image: '/img/hero.jpg', caption: { en: 'Stage 3, last light', ar: 'الاستوديو 3، آخر الضوء' } },
    { image: '/img/w-car.jpg', caption: { en: 'Long Way Home', ar: 'طريق طويل للبيت' } },
    { image: '/img/w-perfume.jpg', caption: { en: 'Amber Hours', ar: 'ساعات العنبر' } },
    { image: '/img/w-sport.jpg', caption: { en: 'Dust & Distance', ar: 'غبار ومسافة' } },
    { image: '/img/w-short.jpg', caption: { en: 'Two Chairs', ar: 'كرسيان' } },
    { image: '/img/w-food.jpg', caption: { en: 'First Pour', ar: 'أول صبّة' } },
    { image: '/img/w-fashion.jpg', caption: { en: 'Linen Season', ar: 'موسم الكتان' } },
    { image: '/img/grading.jpg', caption: { en: 'Suite 2, grade', ar: 'غرفة 2، تصحيح الألوان' } },
  ],
}

export const services = {
  index: '03',
  label: { en: 'What we do', ar: 'ما نفعله' },
  title: { en: 'From the first idea to the final mix', ar: 'من أول فكرة إلى المكساج النهائي' },
  items: [
    {
      id: 'development',
      no: '01',
      image: '/img/light.jpg',
      title: { en: 'Development', ar: 'تطوير الفكرة' },
      body: {
        en: 'Idea, script, treatment and boards. We build the film on paper before anyone lifts a camera, and we tell you early if the idea will not survive the budget.',
        ar: 'الفكرة، السكربت، المعالجة، واللوحات. نبني الفيلم على الورق قبل أن يرفع أحد كاميرا، ونقول لك مبكرًا إن كانت الفكرة لن تصمد أمام الميزانية.',
      },
    },
    {
      id: 'direction',
      no: '02',
      image: '/img/w-short.jpg',
      title: { en: 'Direction', ar: 'الإخراج' },
      body: {
        en: 'Casting, performance and a visual language that survives the edit. One director on the film, from the first call to the last frame.',
        ar: 'اختيار الممثلين، الأداء، ولغة بصرية تصمد في المونتاج. مخرج واحد على الفيلم، من أول مكالمة لآخر كادر.',
      },
    },
    {
      id: 'production',
      no: '03',
      image: '/img/stage.jpg',
      title: { en: 'Production', ar: 'الإنتاج' },
      body: {
        en: 'Crew, locations, permits and schedule. A line producer owns the day so the director can stay inside the frame.',
        ar: 'الفريق، المواقع، التصاريح، والجدول. منتج تنفيذي يمسك اليوم حتى يبقى المخرج داخل الكادر.',
      },
    },
    {
      id: 'edit',
      no: '04',
      image: '/img/camera.jpg',
      title: { en: 'Edit', ar: 'المونتاج' },
      body: {
        en: 'Offline to online in two suites two doors from the stage. Cut, conform, and every deliverable versioned for every platform.',
        ar: 'من المونتاج الأولي للنسخة النهائية في غرفتين على بعد بابين من الاستوديو. قطع، مطابقة، وكل نسخة مُصدّرة لكل منصة.',
      },
    },
    {
      id: 'colour',
      no: '05',
      image: '/img/grading.jpg',
      title: { en: 'Colour', ar: 'تصحيح الألوان' },
      body: {
        en: 'A calibrated grading suite and one colourist on the film. Warm where it should be warm, and consistent across every screen it lands on.',
        ar: 'غرفة تصحيح معايرة ومصحح ألوان واحد على الفيلم. دافئ حيث يجب أن يكون دافئًا، ومتسق على كل شاشة يُعرض عليها.',
      },
    },
    {
      id: 'sound',
      no: '06',
      image: '/img/w-food.jpg',
      title: { en: 'Sound', ar: 'الصوت' },
      body: {
        en: 'Original score, sound design, mix and voice. Finished in stereo or 5.1, with a sound designer who reads the picture before touching a fader.',
        ar: 'موسيقى أصلية، تصميم صوتي، مكساج، وتعليق صوتي. يُسلّم ستيريو أو 5.1، مع مصمم صوت يقرأ الصورة قبل أن يلمس أي مفتاح.',
      },
    },
  ],
}

export const studio = {
  index: '04',
  label: { en: 'Studio & equipment', ar: 'الاستوديو والمعدات' },
  title: { en: 'A stage, a suite, and everything in between', ar: 'استوديو وغرفة مونتاج وكل ما بينهما' },
  body: {
    en: 'One address holds the whole chain: a sound stage with a white cyclorama, a lighting inventory that covers daylight and night interiors, two edit suites and a grading suite. Gear is owned, not rented, so a schedule can move without a truck.',
    ar: 'عنوان واحد يضم السلسلة كلها: استوديو بخلفية بيضاء منحنية، ومخزون إضاءة يغطي النهار والداخل الليلي، وغرفتا مونتاج وغرفة تصحيح ألوان. المعدات مملوكة لا مستأجرة، فيتحرك الجدول دون انتظار شاحنة.',
  },
  specs: [
    { label: { en: 'Stage', ar: 'الاستوديو' }, value: { en: '240 m² sound stage · 6 m to grid · white cyclorama', ar: 'استوديو 240 م² · ارتفاع 6 م · خلفية بيضاء منحنية' } },
    { label: { en: 'Cameras', ar: 'الكاميرات' }, value: { en: 'Two 35 mm-format digital cinema packages', ar: 'حزمتا كاميرا سينمائية رقمية بمقاس 35 مم' } },
    { label: { en: 'Lenses', ar: 'العدسات' }, value: { en: 'Anamorphic and spherical primes, 18–135 mm', ar: 'عدسات ثابتة أنامورفيك وكروية، 18–135 مم' } },
    { label: { en: 'Lighting', ar: 'الإضاءة' }, value: { en: 'HMI, LED and practical rigs, daylight balanced', ar: 'إضاءة HMI وLED وإضاءة عملية، معايرة للنهار' } },
    { label: { en: 'Post', ar: 'المونتاج' }, value: { en: 'Two edit suites · grading suite · 5.1 mix room', ar: 'غرفتا مونتاج · غرفة تصحيح ألوان · غرفة مكساج 5.1' } },
    { label: { en: 'Crews', ar: 'الفِرق' }, value: { en: 'Based in Lisbon, London, Madrid and Casablanca', ar: 'مقرات في لشبونة ولندن ومدريد والدار البيضاء' } },
  ],
  captions: [
    { en: 'Stage 3 — 240 m², white cyclorama', ar: 'الاستوديو 3 — 240 م² بخلفية بيضاء' },
    { en: 'Suite 2 — calibrated grade', ar: 'غرفة 2 — تصحيح ألوان معاير' },
  ],
}

export const team = {
  index: '05',
  label: { en: 'The people', ar: 'الأشخاص' },
  title: { en: 'Small crew, same names every time', ar: 'فريق صغير، نفس الأسماء كل مرة' },
  people: [
    {
      name: 'Duarte Salema',
      image: '/img/team-1.jpg',
      role: { en: 'Founder & Director', ar: 'المؤسس والمخرج' },
      bio: { en: 'Twenty years of commercials, one feature, and a stubborn preference for real light.', ar: 'عشرون عامًا في الإعلانات، وفيلم روائي واحد، وتفضيل عنيد للضوء الحقيقي.' },
    },
    {
      name: 'Tomás Ferreira',
      image: '/img/team-2.jpg',
      role: { en: 'Director of Photography', ar: 'مدير التصوير' },
      bio: { en: 'Shoots on long lenses, meters by eye, and never lets a set go flat.', ar: 'يصوّر بعدسات طويلة، ويقيس الضوء بعينه، ولا يترك المشهد مسطحًا.' },
    },
    {
      name: 'Nadia Haddad',
      image: '/img/team-3.jpg',
      role: { en: 'Editor & Colourist', ar: 'مونتيرة ومصححة ألوان' },
      bio: { en: 'Finds the film in the third pass, then grades it so the warmth reads on a phone.', ar: 'تجد الفيلم في المرور الثالث، ثم تصحح الألوان ليُقرأ الدفء على الهاتف.' },
    },
    {
      name: 'Rui Marques',
      image: '/img/team-4.jpg',
      role: { en: 'Executive Producer', ar: 'المنتج التنفيذي' },
      bio: { en: 'Budgets, permits, weather. The reason the schedule survives the first day.', ar: 'الميزانيات، التصاريح، الطقس. السبب في أن الجدول يصمد بعد أول يوم.' },
    },
  ],
}

export const clients = {
  index: '06',
  label: { en: 'Clients', ar: 'العملاء' },
  title: { en: 'Brands we have made films for', ar: 'علامات صنعنا لها أفلامًا' },
  note: {
    en: 'Names withheld under NDA — listed by category. No client logos are shown, and none of the marks on this page are real.',
    ar: 'الأسماء محجوبة بموجب اتفاقيات سرية — مُدرجة بالفئة. لا تُعرض شعارات عملاء، ولا توجد علامة حقيقية على هذه الصفحة.',
  },
  items: [
    { en: 'A fragrance house', ar: 'دار عطور' },
    { en: 'A German automotive brand', ar: 'علامة سيارات ألمانية' },
    { en: 'A Portuguese fashion label', ar: 'علامة أزياء برتغالية' },
    { en: 'A national telecom', ar: 'شركة اتصالات وطنية' },
    { en: 'A specialty coffee roaster', ar: 'محمصة قهوة مختصة' },
    { en: 'A streaming platform', ar: 'منصة بث' },
    { en: 'A hotel group', ar: 'مجموعة فنادق' },
    { en: 'An outdoor equipment maker', ar: 'شركة معدات خارجية' },
  ],
}

export const contact = {
  index: '07',
  label: { en: 'Start a project', ar: 'ابدأ مشروعًا' },
  title: { en: 'Tell us the film you want to make', ar: 'قل لنا الفيلم الذي تريد صناعته' },
  body: {
    en: 'Send a short brief. We answer within two working days, and we will tell you honestly if we are not the right house for it.',
    ar: 'أرسل موجزًا قصيرًا. نرد خلال يومي عمل، ونقول لك بصراحة إن لم نكن البيت المناسب للفيلم.',
  },
  address: {
    label: { en: 'Studio', ar: 'الاستوديو' },
    lines: ['Half Light, Studio 3', 'Cais do Sodré, 1200-109 Lisbon', 'Portugal'],
  },
  email: { label: { en: 'Email', ar: 'البريد' }, value: 'hello@halflight.demo', note: { en: 'demo address', ar: 'عنوان تجريبي' } },
  hours: { label: { en: 'Hours', ar: 'المواعيد' }, value: { en: 'Mon–Fri, 09:30–18:00 WET', ar: 'الاثنين–الجمعة، 09:30–18:00 بتوقيت غرب أوروبا' } },
  fields: {
    name: { en: 'Your name', ar: 'اسمك' },
    company: { en: 'Company', ar: 'الشركة' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    type: { en: 'Project type', ar: 'نوع المشروع' },
    budget: { en: 'Budget', ar: 'الميزانية' },
    timeline: { en: 'When do you need it?', ar: 'متى تحتاجه؟' },
    message: { en: 'The brief', ar: 'الموجز' },
  },
  types: [
    { en: 'TV commercial', ar: 'إعلان تلفزيوني' },
    { en: 'Branded film', ar: 'فيلم علامة' },
    { en: 'Social campaign', ar: 'حملة سوشيال' },
    { en: 'Short film', ar: 'فيلم قصير' },
    { en: 'Something else', ar: 'شيء آخر' },
  ],
  budgets: ['Under €20k', '€20k – €50k', '€50k – €120k', '€120k +', 'Not sure yet'],
  timelines: [
    { en: 'Within a month', ar: 'خلال شهر' },
    { en: '1–3 months', ar: 'شهر إلى ثلاثة' },
    { en: 'Later this year', ar: 'لاحقًا هذا العام' },
    { en: 'Still planning', ar: 'ما زلنا نخطط' },
  ],
}

export const footer = {
  nav: [
    { en: 'Work', ar: 'الأعمال', id: 'work' },
    { en: 'Services', ar: 'الخدمات', id: 'services' },
    { en: 'Studio', ar: 'الاستوديو', id: 'studio' },
    { en: 'Team', ar: 'الفريق', id: 'team' },
    { en: 'Contact', ar: 'تواصل', id: 'contact' },
  ],
  legal: {
    en: 'Half Light is a fictional production house, built as a design demonstration. Every film, client, person and address on this site is invented, and all images are AI-generated.',
    ar: '«هاف لايت» بيت إنتاج خيالي، أُنشئ كنموذج تصميمي. كل فيلم وعميل وشخص وعنوان على هذا الموقع مُختلق، وكل الصور مولّدة بالذكاء الاصطناعي.',
  },
  rights: { en: '© 2026 Half Light. Concept site.', ar: '© 2026 هاف لايت. موقع تصوري.' },
  back: { en: 'Back to top', ar: 'للأعلى' },
}
