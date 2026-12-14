export type Language = 'bn' | 'en';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface TimelineChapter {
  id: string;
  index: string;
  period: BilingualText;
  title: BilingualText;
  role: BilingualText;
  location: BilingualText;
  summary: BilingualText;
  highlights: { bn: string[]; en: string[] };
  image: string;
  imageCaption: BilingualText;
}

export interface ManifestoItem {
  id: string;
  number: string;
  category: 'infrastructure' | 'youth' | 'safety' | 'heritage';
  categoryLabel: BilingualText;
  title: BilingualText;
  description: BilingualText;
  targetAreas: BilingualText;
  metric: BilingualText;
}

export interface AreaWardProfile {
  id: string;
  name: BilingualText;
  wards: BilingualText;
  focusTitle: BilingualText;
  priorities: { bn: string[]; en: string[] };
}

export interface GalleryPhoto {
  id: string;
  figureNumber: BilingualText;
  category: 'outreach' | 'assembly' | 'heritage' | 'welfare';
  categoryLabel: BilingualText;
  title: BilingualText;
  location: BilingualText;
  date: BilingualText;
  caption: BilingualText;
  src: string;
  aspect: 'wide' | 'portrait' | 'standard';
}

export interface PressArticle {
  id: string;
  tier: 'lead' | 'feature' | 'brief';
  source: BilingualText;
  date: BilingualText;
  readTime: BilingualText;
  title: BilingualText;
  deck: BilingualText;
  fullText: { bn: string[]; en: string[] };
  quote?: BilingualText;
  image?: string;
}

export const OFFICIAL_LINKS = {
  facebook: 'https://www.facebook.com/mdeshaqsarker.fb',
  facebookHandle: '@mdeshaqsarker.fb',
  website: 'https://ishaqsarker.com',
  email: 'contact@ishaqsarker.com',
};

export const IMAGES = {
  portrait: '/src/assets/images/hero_leader_portrait_1797226348786.jpg',
  heritage: '/src/assets/images/old_dhaka_heritage_1797226349688.jpg',
  rally: '/src/assets/images/public_rally_dhaka_1797226349634.jpg',
  outreach: '/src/assets/images/community_outreach_1797226351487.jpg',
  youth: '/src/assets/images/youth_dialogue_ncp_1797226352703.jpg',
  welfare: '/src/assets/images/social_welfare_drive_1797226353394.jpg',
};

export const HERO_METRICS = [
  {
    value: { bn: '৩০০+', en: '300+' },
    label: {
      bn: 'গণতান্ত্রিক আন্দোলনে রাজনৈতিক মামলা ও অটল সংগ্রাম',
      en: 'Political cases faced during democratic street movements',
    },
  },
  {
    value: { bn: '১১,৫১৭', en: '11,517' },
    label: {
      bn: 'ত্রয়োদশ সংসদ নির্বাচনে ঢাকা-৭ আসনে স্বতন্ত্র ভোট',
      en: 'Independent votes secured in Dhaka-7 (13th Parliament)',
    },
  },
  {
    value: { bn: '১৫টি ওয়ার্ড', en: '15 Wards' },
    label: {
      bn: 'লালবাগ, কামরাঙ্গীরচর, বংশাল ও কোতোয়ালিতে জনসংযোগ',
      en: 'Grassroots coverage across Lalbagh, Bangshal & Kamrangirchar',
    },
  },
  {
    value: { bn: '২৬ এপ্রিল ২০২৬', en: '26 Apr 2026' },
    label: {
      bn: 'এনসিপি ঢাকা মহানগর দক্ষিণের আহ্বায়ক হিসেবে দায়িত্ব',
      en: 'Appointed Convener, NCP Dhaka Metropolitan South',
    },
  },
];

export const FACT_SHEET: { label: BilingualText; value: BilingualText }[] = [
  {
    label: { bn: 'পূর্ণ নাম', en: 'Full Name' },
    value: { bn: 'মোহাম্মদ ইসহাক সরকার (Md Eshaq Sarker)', en: 'Mohammad Ishaq Sarker (Md Eshaq Sarker)' },
  },
  {
    label: { bn: 'বর্তমান দায়িত্ব', en: 'Current Office' },
    value: {
      bn: 'আহ্বায়ক, ঢাকা মহানগর দক্ষিণ — জাতীয় নাগরিক পার্টি (এনসিপি)',
      en: 'Convener, Dhaka Metropolitan South — National Citizen Party (NCP)',
    },
  },
  {
    label: { bn: 'পৈতৃক নিবাস ও ভিত্তি', en: 'Roots & Base' },
    value: { bn: 'বংশাল ও লালবাগ, পুরান ঢাকা', en: 'Bangshal & Lalbagh, Old Dhaka' },
  },
  {
    label: { bn: 'নির্বাচনী জনপদ', en: 'Constituency' },
    value: {
      bn: 'ঢাকা-৭ (ডিএসসিসি ওয়ার্ড ২৩–৩৩, ৩৫, ৩৬, ৫৬ ও ৫৭)',
      en: 'Dhaka-7 (DSCC Wards 23–33, 35, 36, 56 & 57)',
    },
  },
  {
    label: { bn: 'পূর্ববর্তী সাংগঠনিক নেতৃত্ব', en: 'Former Leadership' },
    value: {
      bn: 'সাবেক কেন্দ্রীয় সাংগঠনিক সম্পাদক, ছাত্রদল ও যুবদল',
      en: 'Former Central Organizing Secretary, Chhatra Dal & Jubo Dal',
    },
  },
  {
    label: { bn: 'অফিসিয়াল ফেসবুক', en: 'Official Facebook' },
    value: { bn: 'facebook.com/mdeshaqsarker.fb', en: 'facebook.com/mdeshaqsarker.fb' },
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'chhatradal',
    index: '০১',
    period: { bn: 'ছাত্ররাজনীতি ও সাংগঠনিক ভিত্তি', en: 'Student Politics & Roots' },
    title: {
      bn: 'জাতীয়তাবাদী ছাত্রদলের কেন্দ্রীয় সাংগঠনিক নেতৃত্ব',
      en: 'Central Organizing Leadership in Chhatra Dal',
    },
    role: {
      bn: 'সাবেক কেন্দ্রীয় সাংগঠনিক সম্পাদক, জাতীয়তাবাদী ছাত্রদল',
      en: 'Former Central Organizing Secretary, Jatiyatabadi Chhatra Dal',
    },
    location: { bn: 'ঢাকা ও পুরান ঢাকা', en: 'Dhaka & Old Dhaka' },
    summary: {
      bn: 'পুরান ঢাকার বংশাল ও লালবাগের ঐতিহ্যবাহী সামাজিক পরিমণ্ডলে বেড়ে ওঠা মোহাম্মদ ইসহাক সরকার ছাত্রজীবন থেকেই গণতান্ত্রিক অধিকার ও ছাত্রসমাজের ন্যায্য দাবির আন্দোলনে যুক্ত হন। সাংগঠনিক দক্ষতা ও তৃণমূল সংযোগের কারণে তিনি জাতীয়তাবাদী ছাত্রদলের কেন্দ্রীয় সংসদের সাংগঠনিক সম্পাদকের দায়িত্ব পালন করেন।',
      en: 'Raised in the historic neighborhoods of Bangshal and Lalbagh in Old Dhaka, Mohammad Ishaq Sarker entered student politics to champion democratic rights. His grassroots organizing strength earned him the post of Central Organizing Secretary of Jatiyatabadi Chhatra Dal.',
    },
    highlights: {
      bn: [
        'পুরান ঢাকা ও মহানগরের শিক্ষাপ্রতিষ্ঠানগুলোতে সুসংগঠিত ছাত্রনেতৃত্ব গড়ে তোলা',
        'ছাত্র অধিকার ও নিরাপদ ক্যাম্পাস আন্দোলনে সম্মুখসারির ভূমিকা',
        'তৃণমূল কর্মীদের সঙ্গে সরাসরি ও জবাবদিহিমূলক সাংগঠনিক সম্পর্ক স্থাপন',
      ],
      en: [
        'Built cohesive student committees across Old Dhaka and metropolitan campuses',
        'Led frontline advocacy for student rights and campus democracy',
        'Established direct grassroots accountability with neighborhood youth organizers',
      ],
    },
    image: IMAGES.heritage,
    imageCaption: {
      bn: 'চিত্র ০২ · পুরান ঢাকার লালবাগ ও ঐতিহাসিক জনপদ, যেখান থেকে তাঁর রাজনৈতিক পথচলার সূচনা',
      en: 'Fig. 02 · Historic Lalbagh in Old Dhaka, the foundational home of his civic journey',
    },
  },
  {
    id: 'jubodal',
    index: '০২',
    period: { bn: 'যুবনেতৃত্ব ও ফ্যাসিবাদবিরোধী সংগ্রাম', en: 'Youth Wing & Democratic Struggle' },
    title: {
      bn: 'যুবদলের সাংগঠনিক সম্পাদক ও ৩০০+ মামলার অগ্নিপরীক্ষা',
      en: 'Jubo Dal Organizing Secretary & Over 300 Political Cases',
    },
    role: {
      bn: 'সাবেক কেন্দ্রীয় সাংগঠনিক সম্পাদক, জাতীয়তাবাদী যুবদল',
      en: 'Former Central Organizing Secretary, Jatiyatabadi Jubo Dal',
    },
    location: { bn: 'ঢাকা মহানগর ও সারাদেশ', en: 'Dhaka Metropolitan & Nationwide' },
    summary: {
      bn: 'পরবর্তীতে তিনি বাংলাদেশ জাতীয়তাবাদী যুবদলের কেন্দ্রীয় নির্বাহী কমিটির সাংগঠনিক সম্পাদকের দায়িত্ব পালন করেন। দীর্ঘ দেড় দশকের গণতান্ত্রিক আন্দোলনে রাজপথে সক্রিয় থাকার কারণে তাঁর বিরুদ্ধে তিন শতাধিক রাজনৈতিক মামলা দায়ের করা হয় এবং তাঁকে দীর্ঘ কারাবরণ ও নিপীড়নের মুখোমুখি হতে হয়। ৫ আগস্ট ২০২৪-এর গণঅভ্যুত্থানের পর অধিকাংশ মামলা থেকে তিনি অব্যাহতি পান।',
      en: 'Later serving as Central Organizing Secretary of Jubo Dal, he remained on the frontlines of anti-authoritarian street movements. He endured over 300 politically motivated cases and prolonged imprisonment before receiving acquittal in most cases following the August 5, 2024 uprising.',
    },
    highlights: {
      bn: [
        'বিগত শাসনামলে গণতন্ত্র পুনরুদ্ধার আন্দোলনে সক্রিয় নেতৃত্ব ও ৩০০+ মামলার মোকাবিলা',
        'দীর্ঘ কারাভোগ ও আইনি লড়াইয়ের মধ্য দিয়েও রাজপথের কর্মীদের পাশে থাকা',
        '৫ আগস্ট ২০২৪-এর ছাত্র-জনতার অভ্যুত্থানের পর ন্যায়বিচার ও অব্যাহতি লাভ',
      ],
      en: [
        'Stood firm through 300+ political cases during prolonged pro-democracy protests',
        'Supported incarcerated grassroots activists and their families in Old Dhaka',
        'Acquitted in most political cases after the historic August 5, 2024 changeover',
      ],
    },
    image: IMAGES.outreach,
    imageCaption: {
      bn: 'চিত্র ০৩ · লালবাগ ও বংশালের সাধারণ মানুষ ও প্রবীণদের সঙ্গে নিবিড় কুশল বিনিময়',
      en: 'Fig. 03 · Engaging directly with local residents and elders in Lalbagh and Bangshal',
    },
  },
  {
    id: 'dhaka7',
    index: '০৩',
    period: { bn: 'ফেব্রুয়ারি ২০২৬ · ত্রয়োদশ সংসদ নির্বাচন', en: 'February 2026 · 13th National Election' },
    title: {
      bn: 'ঢাকা-৭ আসনে ‘ফুটবল’ প্রতীকে গণমানুষের স্বতন্ত্র লড়াই',
      en: 'Independent People’s Campaign in Dhaka-7 with the Football Symbol',
    },
    role: {
      bn: 'স্বতন্ত্র সংসদ সদস্য প্রার্থী, ঢাকা-৭ (ফুটবল প্রতীক)',
      en: 'Independent Parliamentary Candidate, Dhaka-7 (Football Symbol)',
    },
    location: { bn: 'লালবাগ, কামরাঙ্গীরচর, বংশাল ও কোতোয়ালি', en: 'Lalbagh, Kamrangirchar, Bangshal & Kotwali' },
    summary: {
      bn: 'ত্রয়োদশ জাতীয় সংসদ নির্বাচনে দলীয় মনোনয়ন বঞ্চনার পর পুরান ঢাকার সাধারণ মানুষের ভালোবাসা ও দাবির প্রতি সম্মান জানিয়ে তিনি ঢাকা-৭ আসন থেকে ‘ফুটবল’ প্রতীকে স্বতন্ত্র প্রার্থী হিসেবে প্রতিদ্বন্দ্বিতা করেন। প্রতিকূলতা সত্ত্বেও ১১,৫১৭ ভোট অর্জন করে তিনি প্রমাণ করেন যে তাঁর শক্তি কোনো দলীয় তদবির নয়—বরং স্থানীয় জনগণের আস্থা।',
      en: 'Respecting grassroots calls from Old Dhaka residents, he contested the 13th Parliamentary Election as an independent candidate in Dhaka-7 under the Football symbol. Securing 11,517 votes despite organizational obstacles demonstrated his enduring local trust.',
    },
    highlights: {
      bn: [
        'ডিএসসিসির ২৩–৩৩, ৩৫, ৩৬, ৫৬ ও ৫৭ নম্বর ওয়ার্ডের প্রতিটি মহল্লায় সরাসরি গণসংযোগ',
        'জলাবদ্ধতা নিরসন, মাদকমুক্ত সমাজ ও অগ্নিনিরাপত্তা নিয়ে সুনির্দিষ্ট ইশতেহার উপস্থাপন',
        'স্বতন্ত্র প্রার্থী হিসেবে ১১,৫১৭ জন ভোটারের সরাসরি সমর্থন ও আস্থা অর্জন',
      ],
      en: [
        'Door-to-door outreach across all 15 wards of Dhaka-7 (Wards 23–33, 35, 36, 56 & 57)',
        'Published a localized manifesto addressing drainage, fire safety, and youth employment',
        'Earned 11,517 independent citizen votes rooted in personal community goodwill',
      ],
    },
    image: IMAGES.welfare,
    imageCaption: {
      bn: 'চিত্র ০৪ · পুরান ঢাকার প্রান্তিক ও প্রবীণ নাগরিকদের পাশে সামাজিক সহায়তা ও গণসংযোগ কর্মসূচি',
      en: 'Fig. 04 · Community care and neighborhood outreach programs across Old Dhaka',
    },
  },
  {
    id: 'ncp',
    index: '০৪',
    period: { bn: 'এপ্রিল ২০২৬ — বর্তমান', en: 'April 2026 — Present' },
    title: {
      bn: 'জাতীয় নাগরিক পার্টিতে (এনসিপি) যোগদান ও ঢাকা মহানগর দক্ষিণের নেতৃত্ব',
      en: 'Joining National Citizen Party (NCP) & Leading Dhaka Metropolitan South',
    },
    role: {
      bn: 'আহ্বায়ক, ঢাকা মহানগর দক্ষিণ — জাতীয় নাগরিক পার্টি (এনসিপি)',
      en: 'Convener, Dhaka Metropolitan South — National Citizen Party (NCP)',
    },
    location: { bn: 'ঢাকা মহানগর দক্ষিণ', en: 'Dhaka Metropolitan South' },
    summary: {
      bn: '২৪ এপ্রিল ২০২৬ তারিখে রাজধানীর ইনস্টিটিউশন অব ডিপ্লোমা ইঞ্জিনিয়ার্স মিলনায়তনে হাজারো নেতাকর্মী ও সমর্থকসহ আনুষ্ঠানিকভাবে জাতীয় নাগরিক পার্টিতে (এনসিপি) যোগদান করেন মোহাম্মদ ইসহাক সরকার। এর দুই দিন পর, ২৬ এপ্রিল ২০২৬ তাঁকে এনসিপি ঢাকা মহানগর দক্ষিণ শাখার পুনর্গঠিত আহ্বায়ক কমিটির আহ্বায়ক হিসেবে দায়িত্ব দেওয়া হয়।',
      en: 'On April 24, 2026, Mohammad Ishaq Sarker formally joined the National Citizen Party (NCP) at the Institution of Diploma Engineers in Dhaka alongside thousands of supporters. Two days later, on April 26, 2026, he was appointed Convener of NCP’s Dhaka Metropolitan South Committee.',
    },
    highlights: {
      bn: [
        '২৪ এপ্রিল ২০২৬: এনসিপি আহ্বায়ক নাহিদ ইসলামের উপস্থিতিতে আনুষ্ঠানিক যোগদান',
        '২৬ এপ্রিল ২০২৬: ঢাকা মহানগর দক্ষিণের আহ্বায়ক হিসেবে সাংগঠনিক পুনর্গঠনের দায়িত্ব',
        'তারুণ্যনির্ভর, দুর্নীতিমুক্ত ও নাগরিক অধিকারকেন্দ্রিক নতুন রাজনৈতিক সংস্কৃতি বিনির্মাণ',
      ],
      en: [
        'April 24, 2026: Welcomed into NCP alongside Convener Nahid Islam and civic activists',
        'April 26, 2026: Appointed Convener of NCP Dhaka Metropolitan South Committee',
        'Championing transparent local governance, youth leadership, and state reform',
      ],
    },
    image: IMAGES.rally,
    imageCaption: {
      bn: 'চিত্র ০৫ · রাজধানীতে নাগরিক সমাবেশ ও সাংগঠনিক সম্মেলনে বক্তব্য প্রদান',
      en: 'Fig. 05 · Addressing citizens and organizers at a metropolitan civic assembly in Dhaka',
    },
  },
];

export const MANIFESTO_ITEMS: ManifestoItem[] = [
  {
    id: 'drainage',
    number: '০১.',
    category: 'infrastructure',
    categoryLabel: { bn: 'অবকাঠামো ও পরিবেশ', en: 'Infrastructure & Environment' },
    title: {
      bn: 'জলাবদ্ধতা নিরসন ও আধুনিক ড্রেনেজ ব্যবস্থা',
      en: 'Flood Relief & Modern Drainage Network',
    },
    description: {
      bn: 'লালবাগ, কামরাঙ্গীরচর, বংশাল ও চকবাজারের দীর্ঘদিনের বর্ষাকালীন জলাবদ্ধতা দূর করতে খাল উদ্ধার, পাইপলাইন সংস্কার এবং নিয়মিত বর্জ্য ব্যবস্থাপনা নিশ্চিত করা।',
      en: 'Restoring stormwater lines, clearing blocked drains, and establishing dependable waste collection across Lalbagh, Kamrangirchar, Bangshal, and Chawkbazar.',
    },
    targetAreas: { bn: 'কামরাঙ্গীরচর · লালবাগ · বংশাল', en: 'Kamrangirchar · Lalbagh · Bangshal' },
    metric: { bn: '১৫টি ওয়ার্ডে জরুরি নিষ্কাশন পরিকল্পনা', en: '15-Ward Drainage Action Plan' },
  },
  {
    id: 'youth-jobs',
    number: '০২.',
    category: 'youth',
    categoryLabel: { bn: 'যুব ও কর্মসংস্থান', en: 'Youth & Employment' },
    title: {
      bn: 'মাদকমুক্ত তারুণ্য ও দক্ষতাভিত্তিক কর্মসংস্থান',
      en: 'Drug-Free Youth & Skill-Driven Employment',
    },
    description: {
      bn: 'পুরান ঢাকা ও ঢাকা দক্ষিণের তরুণদের মাদক ও বেকারত্বের অভিশাপ থেকে রক্ষা করে আইটি প্রশিক্ষণ, ক্ষুদ্র উদ্যোক্তা সহায়তা এবং খেলাধুলার মাঠ পুনরুদ্ধার করা।',
      en: 'Protecting neighborhood youth from narcotics through vocational IT training hubs, micro-enterprise support, and reclaiming community playgrounds.',
    },
    targetAreas: { bn: 'ঢাকা মহানগর দক্ষিণ · যুব সমাজ', en: 'Dhaka South · Youth Centers' },
    metric: { bn: 'ওয়ার্ডভিত্তিক দক্ষতা ও ক্রীড়া উদ্যোগ', en: 'Ward-Level Skill & Sports Hubs' },
  },
  {
    id: 'fire-safety',
    number: '০৩.',
    category: 'safety',
    categoryLabel: { bn: 'নাগরিক নিরাপত্তা', en: 'Civic Safety' },
    title: {
      bn: 'রাসায়নিক গুদাম স্থানান্তর ও অগ্নিনিরাপত্তা বলয়',
      en: 'Chemical Warehouse Relocation & Fire Safety',
    },
    description: {
      bn: 'আবাসিক এলাকা থেকে ঝুঁকিপূর্ণ রাসায়নিক গুদাম নিরাপদ শিল্পাঞ্চলে স্থানান্তর, ব্যবসায়ীদের পুনর্বাসন এবং প্রতিটি সরু গলিতে ফায়ার হাইড্রেন্ট স্থাপনের দাবি ও বাস্তবায়ন।',
      en: 'Relocating hazardous chemical storage with fair merchant rehabilitation while installing accessible fire hydrants across dense Old Dhaka lanes.',
    },
    targetAreas: { bn: 'চকবাজার · আরমানিটোলা · বংশাল', en: 'Chawkbazar · Armanitola · Bangshal' },
    metric: { bn: 'জিরো-হ্যাজার্ড আবাসিক নিরাপত্তা লক্ষ্য', en: 'Zero-Hazard Residential Standard' },
  },
  {
    id: 'clean-governance',
    number: '০৪.',
    category: 'safety',
    categoryLabel: { bn: 'নাগরিক নিরাপত্তা', en: 'Civic Safety' },
    title: {
      bn: 'চাঁদাবাজি, দখলদারিত্ব ও সন্ত্রাসমুক্ত নিরাপদ জনপদ',
      en: 'Extortion-Free Commerce & Safe Neighborhoods',
    },
    description: {
      bn: 'ক্ষুদ্র ব্যবসায়ী, ফুটপাত হকার ও সাধারণ নাগরিকদের ওপর যেকোনো ধরনের চাঁদাবাজি ও রাজনৈতিক প্রভাব খাটানো বন্ধ করে স্বচ্ছ নাগরিক কমিটি গঠন।',
      en: 'Ending street extortion and political intimidation against small merchants and residents through transparent citizen watchdog committees.',
    },
    targetAreas: { bn: 'কোতোয়ালি · ইসলামপুর · চকবাজার', en: 'Kotwali · Islampur · Chawkbazar' },
    metric: { bn: 'স্বচ্ছ নাগরিক জবাবদিহিতা ডেস্ক', en: 'Transparent Citizen Accountability' },
  },
  {
    id: 'heritage-river',
    number: '০৫.',
    category: 'heritage',
    categoryLabel: { bn: 'ঐতিহ্য ও সংস্কৃতি', en: 'Heritage & Culture' },
    title: {
      bn: 'পুরান ঢাকার ঐতিহ্য সংরক্ষণ ও বুড়িগঙ্গা পুনরুদ্ধার',
      en: 'Old Dhaka Heritage & Buriganga Revival',
    },
    description: {
      bn: 'লালবাগ কেল্লা, হোসেনী দালান ও ঐতিহাসিক স্থাপনাগুলোর সুরক্ষা, বুড়িগঙ্গা তীরের পরিবেশবান্ধব ওয়াকওয়ে এবং পুরান ঢাকার শতবর্ষী সংস্কৃতির বিকাশ।',
      en: 'Preserving Lalbagh Fort and historic landmarks alongside clean Buriganga riverfront walkways and Old Dhaka’s centuries-old cultural heritage.',
    },
    targetAreas: { bn: 'লালবাগ · সোয়ারীঘাট · বুড়িগঙ্গা তীর', en: 'Lalbagh · Swarighat · Buriganga' },
    metric: { bn: 'ঐতিহ্য ও পরিবেশ সুরক্ষা রূপরেখা', en: 'Heritage & Riverfront Charter' },
  },
  {
    id: 'health-education',
    number: '০৬.',
    category: 'infrastructure',
    categoryLabel: { bn: 'অবকাঠামো ও পরিবেশ', en: 'Infrastructure & Environment' },
    title: {
      bn: 'সহজলভ্য স্বাস্থ্যসেবা ও নাগরিক ডিজিটাল সহায়তা',
      en: 'Accessible Healthcare & Civic Service Desks',
    },
    description: {
      bn: 'কামরাঙ্গীরচর ও লালবাগের ঘনবসতিপূর্ণ এলাকার মা-শিশু ও প্রবীণদের জন্য প্রাথমিক স্বাস্থ্যকেন্দ্র আধুনিকায়ন এবং জন্মনিবন্ধন-নাগরিক সেবাকে হয়রানিমুক্ত করা।',
      en: 'Upgrading primary healthcare clinics for mothers and seniors in Kamrangirchar and Lalbagh while streamlining ward civic documentation.',
    },
    targetAreas: { bn: 'কামরাঙ্গীরচর · ওয়ার্ড ৫৬ ও ৫৭', en: 'Kamrangirchar · Wards 56 & 57' },
    metric: { bn: 'প্রান্তিক নাগরিক স্বাস্থ্য ও সেবা সহায়তা', en: 'Community Health & Service Desk' },
  },
];

export const AREA_WARD_PROFILES: AreaWardProfile[] = [
  {
    id: 'lalbagh',
    name: { bn: 'লালবাগ', en: 'Lalbagh' },
    wards: { bn: 'ডিএসসিসি ওয়ার্ড ২৩, ২৪, ২৫ ও ২৬', en: 'DSCC Wards 23, 24, 25 & 26' },
    focusTitle: {
      bn: 'ঐতিহ্য সুরক্ষা, যানজট নিরসন ও নিরাপদ আবাসন',
      en: 'Heritage Conservation, Traffic Relief & Safe Housing',
    },
    priorities: {
      bn: [
        'লালবাগ কেল্লা সংলগ্ন সড়কে শৃঙ্খলা ও পথচারীবান্ধব পরিবেশ',
        'আজিমপুর ও লালবাগ এলাকায় বিশুদ্ধ পানি ও গ্যাস সরবরাহের স্থায়ী সমাধান',
        'স্থানীয় খেলার মাঠ ও পাঠাগার পুনরুজ্জীবিতকরণ',
      ],
      en: [
        'Pedestrian-friendly streets around Lalbagh Fort and Azimpur',
        'Dependable clean water and utility infrastructure for residential blocks',
        'Reviving neighborhood libraries and youth sports grounds',
      ],
    },
  },
  {
    id: 'kamrangirchar',
    name: { bn: 'কামরাঙ্গীরচর', en: 'Kamrangirchar' },
    wards: { bn: 'ডিএসসিসি ওয়ার্ড ৫৬ ও ৫৭', en: 'DSCC Wards 56 & 57' },
    focusTitle: {
      bn: 'বর্ষার জলাবদ্ধতা নিরসন, স্বাস্থ্যকেন্দ্র ও সড়ক প্রশস্তকরণ',
      en: 'Monsoon Flood Relief, Clinics & Road Connectivity',
    },
    priorities: {
      bn: [
        'লোহার ব্রিজ থেকে মূল সড়ক ও অভ্যন্তরীণ গলির টেকসই সংস্কার',
        'শ্রমিক ও নিম্নআয়ের পরিবারের জন্য সাশ্রয়ী স্বাস্থ্যসেবা ও মাতৃসদন',
        'কামরাঙ্গীরচরে পরিকল্পিত নগরায়ণ ও নদীর তীর সংরক্ষণ',
      ],
      en: [
        'Widening key feeder roads and repairing internal alley drainage',
        'Accessible maternal and primary clinics for working families',
        'Planned urban services and sustainable riverfront protection',
      ],
    },
  },
  {
    id: 'bangshal',
    name: { bn: 'বংশাল', en: 'Bangshal' },
    wards: { bn: 'ডিএসসিসি ওয়ার্ড ৩২, ৩৩, ৩৫ ও ৩৬', en: 'DSCC Wards 32, 33, 35 & 36' },
    focusTitle: {
      bn: 'ব্যবসাবান্ধব পরিবেশ, অগ্নিনিরাপত্তা ও চাঁদাবাজিমুক্ত বাজার',
      en: 'Merchant Security, Fire Readiness & Extortion-Free Trade',
    },
    priorities: {
      bn: [
        'বংশাল, নাজিরাবাজার ও নবাবপুরের ক্ষুদ্র ও মাঝারি ব্যবসায়ীদের নিরাপত্তা',
        'ঝুঁকিপূর্ণ বৈদ্যুতিক তার অপসারণ ও গলিমুখে ফায়ার হাইড্রেন্ট স্থাপন',
        'স্থানীয় ঐতিহ্যবাহী পুকুর ও উন্মুক্ত স্থান সংরক্ষণ',
      ],
      en: [
        'Safe commercial corridors for Bangshal and Nawabpur traders',
        'Overhead cable management and alley-mouth fire safety hydrants',
        'Preserving Bangshal’s historic ponds and community squares',
      ],
    },
  },
  {
    id: 'chawkbazar',
    name: { bn: 'চকবাজার', en: 'Chawkbazar' },
    wards: { bn: 'ডিএসসিসি ওয়ার্ড ২৭, ২৮, ২৯ ও ৩০', en: 'DSCC Wards 27, 28, 29 & 30' },
    focusTitle: {
      bn: 'রাসায়নিক নিরাপত্তা, আধুনিক পাইকারি বাণিজ্য ও বর্জ্য ব্যবস্থাপনা',
      en: 'Chemical Safety, Modern Wholesale Logistics & Sanitation',
    },
    priorities: {
      bn: [
        'ক্ষতিগ্রস্ত না করেই নিরাপদ বিকল্প স্থানে রাসায়নিক গুদাম স্থানান্তর',
        'রাতের সময় নির্ধারিত পণ্য লোডিং-আনলোডিং ব্যবস্থাপনায় যানজট হ্রাস',
        'চকবাজার ও উর্দু রোড এলাকায় আধুনিক স্যানিটেশন ও বর্জ্য অপসারণ',
      ],
      en: [
        'Fair relocation of hazardous chemical storage to designated zones',
        'Scheduled night logistics to ease daytime wholesale gridlock',
        'Upgraded daily sanitation across Chawkbazar and Urdu Road',
      ],
    },
  },
  {
    id: 'kotwali',
    name: { bn: 'কোতোয়ালি ও দক্ষিণ ঢাকা', en: 'Kotwali & South Dhaka' },
    wards: { bn: 'ওয়ার্ড ৩১ ও ঢাকা মহানগর দক্ষিণ', en: 'Ward 31 & Dhaka Metropolitan South' },
    focusTitle: {
      bn: 'নাগরিক অধিকার, তরুণ নেতৃত্ব ও জবাবদিহিমূলক স্থানীয় শাসন',
      en: 'Citizen Rights, Youth Leadership & Accountable Governance',
    },
    priorities: {
      bn: [
        'ইসলামপুর, সদরঘাট ও বাবুবাজারে নিরাপদ যাতায়াত ও নদী বন্দর সংযোগ',
        'ঢাকা মহানগর দক্ষিণের প্রতিটি থানায় এনসিপির নাগরিক সংলাপ কেন্দ্র',
        'দলীয়করণমুক্ত ও জনবান্ধব স্থানীয় সরকার নির্বাচন প্রস্তুতি',
      ],
      en: [
        'Safer transit links connecting Islampur, Sadarghat, and Babubazar',
        'Neighborhood citizen listening desks across every Dhaka South thana',
        'Building a transparent, youth-led movement for local governance',
      ],
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    figureNumber: { bn: 'চিত্র ০১', en: 'Fig. 01' },
    category: 'assembly',
    categoryLabel: { bn: 'জনসভা', en: 'Public Assembly' },
    title: {
      bn: 'রাজধানীতে নাগরিক সমাবেশ ও নতুন রাজনৈতিক প্রত্যয়',
      en: 'Addressing Metropolitan Civic Assembly in Dhaka',
    },
    location: { bn: 'ডিপ্লোমা ইঞ্জিনিয়ার্স মিলনায়তন, ঢাকা', en: 'IDEB Auditorium, Dhaka' },
    date: { bn: 'এপ্রিল ২০২৬', en: 'April 2026' },
    caption: {
      bn: 'জাতীয় নাগরিক পার্টিতে (এনসিপি) যোগদান এবং ঢাকা মহানগর দক্ষিণের পুনর্গঠন উপলক্ষে আয়োজিত সমাবেশে হাজারো নাগরিক ও তরুণদের উদ্দেশ্যে বক্তব্য।',
      en: 'Addressing citizens, organizers, and youth delegates on building a transparent, accountable civic politics in Dhaka Metropolitan South.',
    },
    src: IMAGES.rally,
    aspect: 'wide',
  },
  {
    id: 'g2',
    figureNumber: { bn: 'চিত্র ০২', en: 'Fig. 02' },
    category: 'outreach',
    categoryLabel: { bn: 'গণসংযোগ', en: 'Outreach' },
    title: {
      bn: 'পুরান ঢাকার লালবাগ ও বংশালে সাধারণ মানুষের সঙ্গে কুশল বিনিময়',
      en: 'Grassroots Street Dialogue in Old Dhaka',
    },
    location: { bn: 'লালবাগ ও বংশাল, ঢাকা-৭', en: 'Lalbagh & Bangshal, Dhaka-7' },
    date: { bn: 'ফেব্রুয়ারি ২০২৬', en: 'February 2026' },
    caption: {
      bn: 'অলিগলি ও বাজার ঘুরে প্রবীণ মুরুব্বি এবং ক্ষুদ্র ব্যবসায়ীদের দৈনন্দিন সমস্যা ও প্রত্যাশার কথা সরাসরি শোনা।',
      en: 'Listening directly to neighborhood elders and shopkeepers along historic lanes of Lalbagh and Bangshal.',
    },
    src: IMAGES.outreach,
    aspect: 'standard',
  },
  {
    id: 'g3',
    figureNumber: { bn: 'চিত্র ০৩', en: 'Fig. 03' },
    category: 'heritage',
    categoryLabel: { bn: 'পুরান ঢাকা', en: 'Old Dhaka' },
    title: {
      bn: 'ঐতিহ্যের লালবাগ কেল্লা ও প্রাণের পুরান ঢাকা',
      en: 'Historic Lalbagh Fort & Old Dhaka Heritage',
    },
    location: { bn: 'লালবাগ, পুরান ঢাকা', en: 'Lalbagh, Old Dhaka' },
    date: { bn: 'আর্কাইভ ২০২৬', en: 'Archive 2026' },
    caption: {
      bn: 'শতবর্ষী ঐতিহ্য ও আধুনিক নাগরিক সুবিধার সমন্বয়ে বাসযোগ্য পুরান ঢাকা গড়ে তোলার অঙ্গীকার।',
      en: 'Preserving Old Dhaka’s centuries-old Mughal heritage while modernizing essential urban infrastructure.',
    },
    src: IMAGES.heritage,
    aspect: 'wide',
  },
  {
    id: 'g4',
    figureNumber: { bn: 'চিত্র ০৪', en: 'Fig. 04' },
    category: 'assembly',
    categoryLabel: { bn: 'জনসভা', en: 'Public Assembly' },
    title: {
      bn: 'তারুণ্য ও পেশাজীবীদের সঙ্গে ঢাকা মহানগর সংলাপ',
      en: 'Youth & Professionals Policy Roundtable',
    },
    location: { bn: 'ঢাকা মহানগর দক্ষিণ কার্যালয়', en: 'Dhaka Metropolitan South' },
    date: { bn: 'মে ২০২৬', en: 'May 2026' },
    caption: {
      bn: 'শিক্ষার্থী, তরুণ উদ্যোক্তা ও স্থানীয় সংগঠকদের নিয়ে স্থানীয় সরকার সংস্কার ও কর্মসংস্থান বিষয়ক গোলটেবিল বৈঠক।',
      en: 'Collaborative policy session with students, young professionals, and ward organizers shaping civic reform proposals.',
    },
    src: IMAGES.youth,
    aspect: 'standard',
  },
  {
    id: 'g5',
    figureNumber: { bn: 'চিত্র ০৫', en: 'Fig. 05' },
    category: 'welfare',
    categoryLabel: { bn: 'সমাজসেবা', en: 'Social Welfare' },
    title: {
      bn: 'প্রান্তিক ও প্রবীণ নাগরিকদের পাশে মানবিক সহায়তা কর্মসূচি',
      en: 'Community Relief & Elderly Care Drive',
    },
    location: { bn: 'কামরাঙ্গীরচর ও লালবাগ', en: 'Kamrangirchar & Lalbagh' },
    date: { bn: 'ডিসেম্বর ২০২৬', en: 'December 2026' },
    caption: {
      bn: 'শীতবস্ত্র ও খাদ্য সহায়তা বিতরণ কার্যক্রমে স্বেচ্ছাসেবকদের সঙ্গে নিয়ে অসহায় মানুষের পাশে দাঁড়ানো।',
      en: 'Neighborhood volunteers distributing winter blankets and essential food parcels with care and dignity.',
    },
    src: IMAGES.welfare,
    aspect: 'standard',
  },
  {
    id: 'g6',
    figureNumber: { bn: 'চিত্র ০৬', en: 'Fig. 06' },
    category: 'outreach',
    categoryLabel: { bn: 'গণসংযোগ', en: 'Outreach' },
    title: {
      bn: 'ঐতিহাসিক স্থাপনার প্রাঙ্গণে নাগরিক প্রত্যয়',
      en: 'Portrait Among Old Dhaka Arches',
    },
    location: { bn: 'বংশাল, পুরান ঢাকা', en: 'Bangshal, Old Dhaka' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: 'পুরান ঢাকার মাটি ও মানুষের অধিকার আদায়ে আপসহীন ও নিরবচ্ছিন্ন জনসেবার অঙ্গীকার।',
      en: 'Standing rooted in Old Dhaka’s community values and steadfast public accountability.',
    },
    src: IMAGES.portrait,
    aspect: 'portrait',
  },
];

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'ncp-convener',
    tier: 'lead',
    source: { bn: 'প্রথম আলো · দ্য ডেইলি স্টার', en: 'Prothom Alo · The Daily Star' },
    date: { bn: '২৬ এপ্রিল ২০২৬', en: 'April 26, 2026' },
    readTime: { bn: '৩ মিনিট পাঠ', en: '3 min read' },
    title: {
      bn: 'এনসিপি ঢাকা মহানগর দক্ষিণের আহ্বায়কের দায়িত্ব পেলেন মোহাম্মদ ইসহাক সরকার',
      en: 'Mohammad Ishaq Sarker Appointed Convener of NCP Dhaka Metropolitan South',
    },
    deck: {
      bn: 'জাতীয় নাগরিক পার্টিতে আনুষ্ঠানিকভাবে যোগদানের মাত্র দুই দিন পর ঢাকা মহানগর দক্ষিণের পুনর্গঠিত আহ্বায়ক কমিটির শীর্ষ দায়িত্ব লাভ করেন দীর্ঘদিনের এই রাজপথের সংগঠক।',
      en: 'Just two days after formally joining the National Citizen Party with thousands of followers, the veteran grassroots organizer was entrusted to lead NCP’s Dhaka Metropolitan South unit.',
    },
    image: IMAGES.rally,
    quote: {
      bn: '“ব্যক্তিগত পদ-পদবির জন্য নয়, বরং পুরান ঢাকা ও মহানগর দক্ষিণের সাধারণ মানুষের অধিকার, মর্যাদা এবং একটি দুর্নীতিমুক্ত নতুন রাজনৈতিক সংস্কৃতি গড়ার লক্ষ্যেই আমার এই নতুন পথচলা।”',
      en: '“This new chapter is not about personal titles—it is about restoring dignity, accountability, and genuine citizen representation across Old Dhaka and Metropolitan South.”',
    },
    fullText: {
      bn: [
        '২৬ এপ্রিল ২০২৬ তারিখে জাতীয় নাগরিক পার্টির (এনসিপি) ঢাকা মহানগর দক্ষিণ শাখার পুনর্গঠিত আহ্বায়ক কমিটি ঘোষণা করা হয়, যেখানে মোহাম্মদ ইসহাক সরকারকে আহ্বায়ক এবং এস এম শাহরিয়ারকে সদস্যসচিব হিসেবে দায়িত্ব প্রদান করা হয়।',
        'এর আগে ২৪ এপ্রিল রাজধানীর ইনস্টিটিউশন অব ডিপ্লোমা ইঞ্জিনিয়ার্স মিলনায়তনে এনসিপির আহ্বায়ক নাহিদ ইসলামসহ কেন্দ্রীয় নেতৃবৃন্দের উপস্থিতিতে ঢাকা-৭ আসনের বিপুলসংখ্যক নেতাকর্মী ও সমর্থক নিয়ে আনুষ্ঠানিকভাবে দলটিতে যোগ দেন তিনি।',
        'দীর্ঘ রাজনৈতিক জীবনে ছাত্রদল ও যুবদলের কেন্দ্রীয় সাংগঠনিক সম্পাদকের দায়িত্ব পালনকালে ফ্যাসিবাদবিরোধী আন্দোলনে ৩০০-এর বেশি মামলার মুখোমুখি হওয়া এই নেতার অন্তর্ভুক্তিকে ঢাকা মহানগরে এনসিপির সাংগঠনিক শক্তি বৃদ্ধির গুরুত্বপূর্ণ মাইলফলক হিসেবে দেখছেন রাজনৈতিক বিশ্লেষকেরা।',
      ],
      en: [
        'On April 26, 2026, the National Citizen Party (NCP) announced its reconstituted Dhaka Metropolitan South convening committee, appointing Mohammad Ishaq Sarker as Convener alongside SM Shahriar as Member Secretary.',
        'Two days earlier, on April 24, he formally joined NCP at a packed ceremony at the Institution of Diploma Engineers in Dhaka in the presence of NCP Convener Nahid Islam, joined by a large grassroots delegation from Dhaka-7.',
        'Having previously served as Central Organizing Secretary of both Chhatra Dal and Jubo Dal and weathered over 300 political cases during democratic movements, his leadership is widely regarded as a major organizational boost for NCP across South Dhaka.',
      ],
    },
  },
  {
    id: 'dhaka7-election',
    tier: 'feature',
    source: { bn: 'যুগান্তর · ঢাকা পোস্ট', en: 'Jugantor · Dhaka Post' },
    date: { bn: 'ফেব্রুয়ারি ২০২৬', en: 'February 2026' },
    readTime: { bn: '২ মিনিট পাঠ', en: '2 min read' },
    title: {
      bn: 'ঢাকা-৭ আসনে ‘ফুটবল’ প্রতীকে স্বতন্ত্র লড়ে ১১,৫১৭ ভোটারের আস্থা অর্জন',
      en: 'Independent Run in Dhaka-7 Garners 11,517 Citizen Votes Under Football Symbol',
    },
    deck: {
      bn: 'লালবাগ, কামরাঙ্গীরচর, বংশাল ও কোতোয়ালির ১৫টি ওয়ার্ডজুড়ে গণসংযোগ ও স্থানীয় উন্নয়ন ইশতেহারে ব্যাপক সাড়া।',
      en: 'Intensive grassroots campaigning across 15 wards of Lalbagh, Kamrangirchar, Bangshal, and Kotwali spotlighted core urban issues.',
    },
    fullText: {
      bn: [
        'ত্রয়োদশ জাতীয় সংসদ নির্বাচনে ঢাকা-৭ (ডিএসসিসি ওয়ার্ড ২৩–৩৩, ৩৫, ৩৬, ৫৬ ও ৫৭) আসন থেকে ‘ফুটবল’ প্রতীকে স্বতন্ত্র প্রার্থী হিসেবে প্রতিদ্বন্দ্বিতা করে ১১,৫১৭ ভোট অর্জন করেন মোহাম্মদ ইসহাক সরকার।',
        'নির্বাচনী প্রচারণায় তিনি পুরান ঢাকার জলাবদ্ধতা নিরসন, মাদক ও চাঁদাবাজি দমন, যুবসমাজের কর্মসংস্থান এবং নাগরিক সেবাকে হয়রানিমুক্ত করার সুনির্দিষ্ট কর্মসূচি তুলে ধরেন, যা স্থানীয় ভোটারদের মধ্যে ইতিবাচক আলোচনার জন্ম দেয়।',
      ],
      en: [
        'Contesting the 13th Parliamentary Election as an independent candidate in Dhaka-7 under the Football symbol, Mohammad Ishaq Sarker secured 11,517 votes across Lalbagh, Kamrangirchar, Bangshal, and Kotwali.',
        'His campaign centered on practical neighborhood remedies—solving monsoon waterlogging, curbing extortion, expanding youth employment, and modernizing fire safety in Old Dhaka.',
      ],
    },
  },
  {
    id: 'local-govt-youth',
    tier: 'feature',
    source: { bn: 'নিউ এজ · দৈনিক ইত্তেফাক', en: 'New Age · Daily Ittefaq' },
    date: { bn: '২৪ এপ্রিল ২০২৬', en: 'April 24, 2026' },
    readTime: { bn: '২ মিনিট পাঠ', en: '2 min read' },
    title: {
      bn: 'দলীয়করণমুক্ত স্থানীয় সরকার ও তারুণ্যের নেতৃত্বে নতুন রাজনীতির আহ্বান',
      en: 'Call for Non-Partisan Local Governance and Youth-Driven Civic Renewal',
    },
    deck: {
      bn: 'যোগদান অনুষ্ঠানে স্থানীয় সরকার প্রতিষ্ঠানগুলোকে জনগণের হাতে ফিরিয়ে দেওয়ার প্রত্যয় ব্যক্ত করা হয়।',
      en: 'Speakers at the Dhaka joining ceremony emphasized empowering citizens and young organizers in upcoming local elections.',
    },
    fullText: {
      bn: [
        '২৪ এপ্রিল ২০২৬ রাজধানীর ডিপ্লোমা ইঞ্জিনিয়ার্স মিলনায়তনে আয়োজিত অনুষ্ঠানে এনসিপি নেতৃত্ব স্থানীয় সরকার প্রতিষ্ঠানগুলোকে দলীয়করণের হাত থেকে মুক্ত করে জনগণের প্রকৃত প্রতিনিধি নির্বাচনের আহ্বান জানায়।',
        'মোহাম্মদ ইসহাক সরকার তাঁর বক্তব্যে দীর্ঘ সংগ্রামের অভিজ্ঞতা ও তারুণ্যের উদ্দীপনাকে একত্রিত করে ঢাকা মহানগর দক্ষিণের প্রতিটি ওয়ার্ডে স্বচ্ছ ও জনবান্ধব সাংগঠনিক কাঠামো গড়ে তোলার প্রতিশ্রুতি দেন।',
      ],
      en: [
        'Speaking at the April 24, 2026 ceremony in Dhaka, NCP leadership stressed protecting local government bodies from partisan capture and preparing community-backed youth candidates nationwide.',
        'Mohammad Ishaq Sarker pledged to unite veteran grassroots experience with youthful civic energy across every ward of Dhaka Metropolitan South.',
      ],
    },
  },
  {
    id: 'legal-acquittal',
    tier: 'brief',
    source: { bn: 'সারা বাংলা · বাংলা স্ট্রিম', en: 'Sarabangla · Bangla Stream' },
    date: { bn: 'আর্কাইভ ২০২৪–২০২৬', en: 'Archive 2024–2026' },
    readTime: { bn: '২ মিনিট পাঠ', en: '2 min read' },
    title: {
      bn: 'তিন শতাধিক রাজনৈতিক মামলার দীর্ঘ লড়াই ও গণঅভ্যুত্থান-পরবর্তী অব্যাহতি',
      en: 'Enduring Over 300 Political Cases and Acquittals Following August 2024',
    },
    deck: {
      bn: 'রাজপথে গণতান্ত্রিক আন্দোলনের কারণে দীর্ঘ কারাবাস ও আইনি হয়রানির পর অধিকাংশ মামলা থেকে অব্যাহতি লাভ।',
      en: 'After years of legal battles and imprisonment during opposition protests, he was acquitted in most cases post-August 5, 2024.',
    },
    fullText: {
      bn: [
        'বিগত সরকারের আমলে গণতান্ত্রিক ও ফ্যাসিবাদবিরোধী আন্দোলনে সক্রিয় ভূমিকার কারণে মোহাম্মদ ইসহাক সরকারের বিরুদ্ধে ৩০০-এর বেশি রাজনৈতিক মামলা দায়ের করা হয়েছিল।',
        '৫ আগস্ট ২০২৪-এর ছাত্র-জনতার গণঅভ্যুত্থানের পর পরিবর্তিত প্রেক্ষাপটে আইনি প্রক্রিয়ায় তিনি অধিকাংশ মামলা থেকে অব্যাহতি লাভ করেন এবং পুনরায় পূর্ণ উদ্যমে জনসেবায় আত্মনিয়োগ করেন।',
      ],
      en: [
        'During the previous regime, over 300 political cases were filed against Mohammad Ishaq Sarker for his active leadership in pro-democracy demonstrations.',
        'Following the August 5, 2024 student-people uprising, he received acquittal in most cases and resumed full-scale community engagement across Old Dhaka.',
      ],
    },
  },
];

export const WARDS_LIST = [
  { bn: 'ওয়ার্ড ২৩ (লালবাগ)', en: 'Ward 23 (Lalbagh)' },
  { bn: 'ওয়ার্ড ২৪ (লালবাগ)', en: 'Ward 24 (Lalbagh)' },
  { bn: 'ওয়ার্ড ২৫ (লালবাগ)', en: 'Ward 25 (Lalbagh)' },
  { bn: 'ওয়ার্ড ২৬ (আজিমপুর-লালবাগ)', en: 'Ward 26 (Azimpur-Lalbagh)' },
  { bn: 'ওয়ার্ড ২৭ (চকবাজার)', en: 'Ward 27 (Chawkbazar)' },
  { bn: 'ওয়ার্ড ২৮ (চকবাজার)', en: 'Ward 28 (Chawkbazar)' },
  { bn: 'ওয়ার্ড ২৯ (চকবাজার-ইসলামবাগ)', en: 'Ward 29 (Chawkbazar-Islambagh)' },
  { bn: 'ওয়ার্ড ৩০ (চকবাজার)', en: 'Ward 30 (Chawkbazar)' },
  { bn: 'ওয়ার্ড ৩১ (কোতোয়ালি-আরমানিটোলা)', en: 'Ward 31 (Kotwali-Armanitola)' },
  { bn: 'ওয়ার্ড ৩২ (বংশাল)', en: 'Ward 32 (Bangshal)' },
  { bn: 'ওয়ার্ড ৩৩ (বংশাল-আগামাসিহ লেন)', en: 'Ward 33 (Bangshal)' },
  { bn: 'ওয়ার্ড ৩৫ (বংশাল-মালিটোলা)', en: 'Ward 35 (Bangshal-Malitola)' },
  { bn: 'ওয়ার্ড ৩৬ (কোতোয়ালি-তাঁতীবাজার)', en: 'Ward 36 (Kotwali-Tantibazar)' },
  { bn: 'ওয়ার্ড ৫৬ (কামরাঙ্গীরচর)', en: 'Ward 56 (Kamrangirchar)' },
  { bn: 'ওয়ার্ড ৫৭ (কামরাঙ্গীরচর)', en: 'Ward 57 (Kamrangirchar)' },
  { bn: 'ঢাকা মহানগর দক্ষিণ (অন্যান্য ওয়ার্ড)', en: 'Dhaka Metropolitan South (Other Wards)' },
];
