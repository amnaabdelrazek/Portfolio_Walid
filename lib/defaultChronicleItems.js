export const DEFAULT_CHRONICLE_CONFIG = {
  kicker: { ar: 'متابعة حصرية ومستمرة', en: 'Latest Updates' },
  title: { ar: 'آخر الأخبار', en: 'Latest News' },
  lead: {
    ar: 'أحدث اللقاءات والندوات التوعوية والمشاركات الإعلامية وحلقات «وقد كان»',
    en: 'Latest appearances, awareness seminars, media interviews, and "Waqad Kan" episodes',
  },
  showMore: { ar: 'عرض كل الأخبار', en: 'View All News' },
  showLess: { ar: 'عرض أخبار مختارة فقط', en: 'Show Selected Only' },
  categories: [
    { key: 'all', label: { ar: 'آخر الأخبار', en: 'Latest News' } },
  ],
};

export const DEFAULT_CHRONICLE_ITEMS = [
  {
    slug: 'latest-tea-samurai',
    src: 'https://i.ytimg.com/vi/M5mtac6QyLM/maxresdefault.jpg',
    category: 'all',
    position: 'object-center',
    title: {
      ar: 'قعدة شاي مع «بطل الساموراي السبعة» — 10 ديسمبر 2026',
      en: 'Tea Session with the Hero of "The Seven Samurai" — Dec 10, 2026',
    },
    caption: {
      ar: 'أحدث حلقات اللواء وليد السيسي في جلسة حوارية عفوية ومفتوحة تروي كواليس وتجارب واقعية من قلب الميدان.',
      en: 'The latest candid tea-table conversation sharing untold stories and real field experiences.',
    },
    linkUrl: 'https://youtu.be/M5mtac6QyLM?si=DOOQE7lAAL0qqy4E',
    linkLabel: { ar: 'شاهد الحلقة على يوتيوب', en: 'Watch on YouTube' },
  },
  {
    slug: 'latest-gezira-seminar',
    src: 'https://i.ytimg.com/vi/yVxu0w5ZxlA/maxresdefault.jpg',
    category: 'all',
    position: 'object-center',
    title: {
      ar: 'ندوة نادي الجزيرة التوعوية — 7 ديسمبر 2026',
      en: 'Gezira Sporting Club Seminar — Dec 7, 2026',
    },
    caption: {
      ar: 'لقاء مفتوح بنادي الجزيرة حول حماية الشباب والأسرة وكشف الأساليب النفسية لاستدراج الشباب نحو المخدرات.',
      en: 'Open awareness seminar at Gezira Club on protecting youth and families.',
    },
    linkUrl: 'https://youtu.be/yVxu0w5ZxlA?si=vn-iq375maAXvEme',
    linkLabel: { ar: 'شاهد الندوة على يوتيوب', en: 'Watch Seminar' },
  },
  {
    slug: 'latest-tv-interview',
    src: '/images/walid-tv.jpg',
    category: 'all',
    position: 'object-top',
    title: {
      ar: 'حوار تلفزيوني: كواليس المكافحة وحماية النشء',
      en: 'Televised Interview: Field Stories & Youth Protection',
    },
    caption: {
      ar: 'ظهور تلفزيوني يناقش التحديات الأمنية المستحدثة ودور الأسرة في اكتشاف علامات الخطر مبكراً.',
      en: 'Televised interview discussing emerging challenges and family protection.',
    },
    linkUrl: 'https://youtu.be/OnqarMrMx-I?si=J0k_UBGBiZQ5orCX',
    linkLabel: { ar: 'شاهد اللقاء التلفزيوني', en: 'Watch TV Interview' },
  },
  {
    slug: 'latest-oman-seminar',
    src: 'https://i.ytimg.com/vi/XGnrky6Pa64/hqdefault.jpg',
    category: 'all',
    position: 'object-center',
    title: {
      ar: 'أولى ندوات اللواء وليد السيسي للجالية المصرية في سلطنة عُمان',
      en: 'Egyptian Community Seminar in Sultanate of Oman',
    },
    caption: {
      ar: 'لقاء موسّع مع الجالية المصرية بسلطنة عُمان حول التوعية الأسرية والوقاية من مخاطر المخدرات المستحدثة.',
      en: 'Open seminar with the Egyptian community in Oman on family protection and awareness.',
    },
    linkUrl: 'https://youtu.be/XGnrky6Pa64?si=ZTJ42nYPNg6qPmD2',
    linkLabel: { ar: 'شاهد اللقاء الكامل', en: 'Watch Full Session' },
  },
  {
    slug: 'latest-nahmadou-part2',
    src: 'https://i.ytimg.com/vi/zOO9p-Tpqc0/maxresdefault.jpg',
    category: 'all',
    position: 'object-center',
    title: {
      ar: 'حلقة «نحمدو وبيبيتو» (2) — 3 ديسمبر 2026',
      en: 'Episode: "Nahmadou & Bibito" (Part 2) — Dec 3, 2026',
    },
    caption: {
      ar: 'تفاصيل لم تُكشف من قبل ومأمورية شارع الأربعين وكيف قادت التحريات الدقيقة لحل لغز القضية.',
      en: 'Previously untold investigation details and how methodical field work cracked the case.',
    },
    linkUrl: 'https://youtu.be/zOO9p-Tpqc0?si=N7r7z2JdZ6TPeczi',
    linkLabel: { ar: 'شاهد الحلقة على يوتيوب', en: 'Watch Episode' },
  },
  {
    slug: 'latest-alexandria-seminar',
    src: '/images/walid-alexandria.jpg',
    category: 'all',
    position: 'object-top',
    title: {
      ar: 'ندوة مكتبة الإسكندرية — حوار مفتوح مع الشباب',
      en: 'Bibliotheca Alexandrina Seminar — Open Youth Talk',
    },
    caption: {
      ar: 'لقاء جماهيري في مكتبة الإسكندرية لتوعية الطلاب والأسر بمخاطر المخدرات التخليقية ومسارات التعافي.',
      en: 'Open lecture at Bibliotheca Alexandrina on synthetic drug risks and recovery.',
    },
    linkUrl: 'https://youtu.be/95S_UFQpnZ4?si=vYS9M2Vey0VmzylI',
    linkLabel: { ar: 'شاهد مقتطفات الندوة', en: 'Watch Seminar Highlights' },
  },
];
