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
  isLogo?: boolean;
}

export interface ManifestoItem {
  id: string;
  number: string;
  category: 'infrastructure' | 'youth' | 'safety' | 'governance';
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
  category: 'branding' | 'outreach' | 'assembly' | 'welfare';
  categoryLabel: BilingualText;
  title: BilingualText;
  location: BilingualText;
  date: BilingualText;
  caption: BilingualText;
  src: string;
  aspect: 'wide' | 'square' | 'standard';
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
  unionPortal: 'https://paharpurup.brahmanbaria.gov.bd',
};

export const BRAND_LOGO = '/assets/aistudio/20261214_120459_c8579a17.png';
export const CAMPAIGN_BANNER =
  '/assets/aistudio/file_000000002c108211b9b18668d96b54f8_e2679dc7.png';
export const CAMPAIGN_BANNER_SECONDARY =
  '/assets/aistudio/1797230199454_575302c3.jpg';

export const IMAGES = {
  logo: BRAND_LOGO,
  banner: CAMPAIGN_BANNER,
  bannerSecondary: CAMPAIGN_BANNER_SECONDARY,
  rally: '/src/assets/images/public_rally_dhaka_1797226349634.jpg',
  outreach: '/src/assets/images/community_outreach_1797226351487.jpg',
  youth: '/src/assets/images/youth_dialogue_ncp_1797226352703.jpg',
  welfare: '/src/assets/images/social_welfare_drive_1797226353394.jpg',
};

export const HERO_METRICS = [
  {
    value: { bn: '৯টি ওয়ার্ড', en: '9 Wards' },
    label: {
      bn: '১০ নং পাহাড়পুর ইউনিয়নের প্রতিটি ওয়ার্ডে সরাসরি গণসংযোগ',
      en: 'Direct grassroots outreach across all 9 wards of Paharpur Union',
    },
  },
  {
    value: { bn: '৪১টি গ্রাম', en: '41 Villages' },
    label: {
      bn: 'মুকুন্দপুর, অলিপুর, পাহাড়পুর ও দাড়িয়াপুরসহ সমগ্র ইউনিয়ন',
      en: 'Serving Mukundapur, Olipur, Paharpur, Dariapur & every village',
    },
  },
  {
    value: { bn: '৫টি হাট-বাজার', en: '5 Markets' },
    label: {
      bn: 'মুকুন্দপুর স্টেশন ও তোফায়েলনগর বাজারসহ স্থানীয় বাণিজ্য কেন্দ্র',
      en: 'Active engagement across Mukundapur Station & Tofayelnagar Bazars',
    },
  },
  {
    value: { bn: '২০.৮২ বর্গ কিমি', en: '20.82 sq km' },
    label: {
      bn: 'বিজয়নগর উপজেলার ঐতিহ্যবাহী ১০ নং পাহাড়পুর ইউনিয়নের সেবায়',
      en: 'Dedicated to building a modern, drug-free 10 No. Paharpur Union',
    },
  },
];

export const FACT_SHEET: { label: BilingualText; value: BilingualText }[] = [
  {
    label: { bn: 'পূর্ণ নাম', en: 'Full Name' },
    value: {
      bn: 'মোহাম্মদ ইছহাক মিয়া (মোঃ ইসহাক সরকার)',
      en: 'Mohammad Eshaq Mia (Md Eshaq Sarker)',
    },
  },
  {
    label: { bn: 'প্রার্থিতা ও লক্ষ্য', en: 'Candidacy' },
    value: {
      bn: 'চেয়ারম্যান পদপ্রার্থী, ১০ নং পাহাড়পুর ইউনিয়ন পরিষদ',
      en: 'Chairman Candidate, 10 No. Paharpur Union Parishad',
    },
  },
  {
    label: { bn: 'সাংগঠনিক দায়িত্ব', en: 'Organizational Role' },
    value: {
      bn: 'সহকারী সেক্রেটারি, বিজয়নগর উপজেলা জামায়াতে ইসলামী',
      en: 'Assistant Secretary, Bijoynagar Upazila Jamaat-e-Islami',
    },
  },
  {
    label: { bn: 'উপজেলা ও জেলা', en: 'Upazila & District' },
    value: {
      bn: 'বিজয়নগর উপজেলা, ব্রাহ্মণবাড়িয়া',
      en: 'Bijoynagar Upazila, Brahmanbaria',
    },
  },
  {
    label: { bn: 'মূল স্লোগান', en: 'Campaign Motto' },
    value: {
      bn: 'চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন',
      en: 'Let’s Build Paharpur Union Together',
    },
  },
  {
    label: { bn: 'অফিসিয়াল ফেসবুক', en: 'Official Facebook' },
    value: { bn: 'facebook.com/mdeshaqsarker.fb', en: 'facebook.com/mdeshaqsarker.fb' },
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'roots',
    index: '০১',
    period: { bn: 'জনপদের সন্তান ও সামাজিক ভিত্তি', en: 'Community Roots & Service' },
    title: {
      bn: 'পাহাড়পুর ইউনিয়নের মানুষের সঙ্গে নিবিড় সম্পর্ক ও সমাজসেবা',
      en: 'Deep Grassroots Bond Across 10 No. Paharpur Union',
    },
    role: {
      bn: 'সমাজসেবক ও স্থানীয় সংগঠক, পাহাড়পুর ইউনিয়ন',
      en: 'Community Organizer & Social Worker, Paharpur Union',
    },
    location: { bn: 'পাহাড়পুর, বিজয়নগর, ব্রাহ্মণবাড়িয়া', en: 'Paharpur, Bijoynagar, Brahmanbaria' },
    summary: {
      bn: 'ব্রাহ্মণবাড়িয়া জেলার বিজয়নগর উপজেলার ঐতিহ্যবাহী ১০ নং পাহাড়পুর ইউনিয়নের প্রতিটি গ্রাম, পাড়া ও সাধারণ মানুষের সুখ-দুঃখের সঙ্গে ওতপ্রোতভাবে মিশে আছেন মোঃ ইসহাক সরকার। অলিপুর, মুকুন্দপুর, পাহাড়পুর, দাড়িয়াপুর ও পার্শ্ববর্তী গ্রামগুলোতে প্রান্তিক মানুষের পাশে দাঁড়ানো এবং ন্যায়নিষ্ঠ সামাজিক মূল্যবোধ প্রতিষ্ঠায় তিনি দীর্ঘদিন ধরে কাজ করে যাচ্ছেন।',
      en: 'Deeply rooted in the 41 villages of 10 No. Paharpur Union under Bijoynagar Upazila, Brahmanbaria, Md Eshaq Sarker has spent years standing beside local families, assisting underserved residents, and fostering ethical community leadership.',
    },
    highlights: {
      bn: [
        '৪১টি গ্রাম ও ৩৯টি মৌজার সাধারণ মানুষ, মুরুব্বি ও যুবসমাজের সঙ্গে নিবিড় যোগাযোগ',
        'দরিদ্র ও অসহায় পরিবারের পাশে শীতবস্ত্র, শিক্ষা ও মানবিক সহায়তা কার্যক্রম',
        'সৎ, আদর্শিক ও সেবামুখী স্থানীয় নেতৃত্ব গড়ে তোলার ধারাবাহিক প্রয়াস',
      ],
      en: [
        'Close personal ties with elders, merchants, farmers, and youth across 41 villages',
        'Year-round community welfare, education aid, and neighborhood solidarity drives',
        'Consistent commitment to honest, accessible, and service-driven local leadership',
      ],
    },
    image: IMAGES.logo,
    imageCaption: {
      bn: 'অফিসিয়াল ব্র্যান্ড এমব্লেম · চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন — মোঃ ইসহাক সরকার',
      en: 'Official Campaign Emblem · Let’s Build Paharpur Union Together — Md Eshaq Sarker',
    },
    isLogo: true,
  },
  {
    id: 'organization',
    index: '০২',
    period: { bn: 'সাংগঠনিক নেতৃত্ব · বিজয়নগর উপজেলা', en: 'Upazila Organizational Leadership' },
    title: {
      bn: 'বিজয়নগর উপজেলায় সুসংগঠিত ও ইনসাফভিত্তিক নেতৃত্ব',
      en: 'Principled Leadership in Bijoynagar Upazila',
    },
    role: {
      bn: 'সহকারী সেক্রেটারি, বিজয়নগর উপজেলা জামায়াতে ইসলামী',
      en: 'Assistant Secretary, Bijoynagar Upazila Jamaat-e-Islami',
    },
    location: { bn: 'বিজয়নগর, ব্রাহ্মণবাড়িয়া', en: 'Bijoynagar, Brahmanbaria' },
    summary: {
      bn: 'বিজয়নগর উপজেলা জামায়াতে ইসলামীর সহকারী সেক্রেটারি হিসেবে দায়িত্ব পালনের মধ্য দিয়ে মোঃ ইসহাক সরকার তৃণমূল পর্যায়ের সাংগঠনিক দক্ষতা, স্বচ্ছতা এবং জনসেবামূলক কার্যক্রমে অনন্য ভূমিকা রাখছেন। অন্যায়, দুর্নীতি ও মাদকমুক্ত সমাজ গড়ার লক্ষ্যে তরুণ ও সচেতন নাগরিকদের ঐক্যবদ্ধ করতে তিনি নিরলসভাবে কাজ করছেন।',
      en: 'Serving as Assistant Secretary of Bijoynagar Upazila Jamaat-e-Islami, Md Eshaq Sarker has championed transparent grassroots organization, uniting conscientious citizens and youth around justice, integrity, and community welfare.',
    },
    highlights: {
      bn: [
        'উপজেলা ও ইউনিয়ন পর্যায়ে সুশৃঙ্খল ও জনবান্ধব সাংগঠনিক কাঠামো গড়ে তোলা',
        'মাদক, সন্ত্রাস ও চাঁদাবাজির বিরুদ্ধে সামাজিক সচেতনতা ও গণপ্রতিরোধ গড়ে তোলা',
        'তরুণ প্রজন্মকে নৈতিক শিক্ষা ও গঠনমূলক সামাজিক কাজে সম্পৃক্ত করা',
      ],
      en: [
        'Strengthened disciplined, accountable grassroots teams across wards and villages',
        'Led community awareness initiatives against narcotics, extortion, and corruption',
        'Engaged students and young residents in constructive civic and moral development',
      ],
    },
    image: IMAGES.youth,
    imageCaption: {
      bn: 'চিত্র ০২ · বিজয়নগর ও পাহাড়পুরের তরুণ ও সুধীজনদের সঙ্গে উন্নয়নমূলক মতবিনিময়',
      en: 'Fig. 02 · Policy and community dialogue with youth and local organizers',
    },
  },
  {
    id: 'outreach',
    index: '০৩',
    period: { bn: 'গণসংযোগ ও বাজার সফর', en: 'Grassroots & Market Outreach' },
    title: {
      bn: 'মুকুন্দপুর স্টেশন বাজার ও তোফায়েলনগর বাজারে ব্যাপক গণসংযোগ',
      en: 'Extensive Outreach Across Mukundapur Station & Tofayelnagar Bazars',
    },
    role: {
      bn: '১০ নং পাহাড়পুর ইউনিয়ন চেয়ারম্যান পদপ্রার্থী',
      en: 'Chairman Candidate, 10 No. Paharpur Union',
    },
    location: { bn: 'মুকুন্দপুর, তোফায়েলনগর ও ৯টি ওয়ার্ড', en: 'Mukundapur, Tofayelnagar & 9 Wards' },
    summary: {
      bn: '১০ নং পাহাড়পুর ইউনিয়ন পরিষদ নির্বাচনকে সামনে রেখে মুকুন্দপুর রেলওয়ে স্টেশন বাজার, তোফায়েলনগর বাজারসহ ইউনিয়নের প্রতিটি হাট-বাজার ও গ্রামে নিয়মিত গণসংযোগ পরিচালনা করছেন মোঃ ইসহাক সরকার। ব্যবসায়ী, কৃষক, শ্রমজীবী ও প্রবীণদের সঙ্গে সরাসরি কথা বলে তিনি এলাকার প্রকৃত সমস্যাগুলো চিহ্নিত করছেন।',
      en: 'Leading an energetic door-to-door campaign across Mukundapur Railway Station Bazar, Tofayelnagar Bazar, and all 9 wards, Md Eshaq Sarker listens directly to shopkeepers, farmers, and families to build a people-first union roadmap.',
    },
    highlights: {
      bn: [
        'মুকুন্দপুর রেলওয়ে স্টেশন বাজার ও তোফায়েলনগর বাজারে ব্যবসায়ী ও জনগণের ব্যাপক সাড়া',
        'প্রতিটি ওয়ার্ডে রাস্তাঘাট সংস্কার, জলাবদ্ধতা ও ড্রেনেজ সমস্যার সরেজমিন পরিদর্শন',
        'দল-মত নির্বিশেষে সকল শ্রেণি-পেশার মানুষের আস্থা ও দোয়া অর্জন',
      ],
      en: [
        'Strong grassroots reception across Mukundapur Station Bazar and Tofayelnagar Bazar',
        'On-the-ground inspections of rural roads, culverts, and drainage needs',
        'Inclusive outreach welcoming feedback from citizens across every profession',
      ],
    },
    image: IMAGES.outreach,
    imageCaption: {
      bn: 'চিত্র ০৩ · বাজার ও গ্রামে সাধারণ মানুষ এবং প্রবীণদের সঙ্গে সরাসরি কুশল বিনিময়',
      en: 'Fig. 03 · Listening to local elders and merchants during village outreach',
    },
  },
  {
    id: 'vision2026',
    index: '০৪',
    period: { bn: 'আগামীর অঙ্গীকার · একসাথে গড়ি পাহাড়পুর', en: 'The Road Ahead · Paharpur Together' },
    title: {
      bn: '“চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন” — ইনসাফ ও উন্নয়নের রূপরেখা',
      en: '“Let’s Build Paharpur Union Together” — A Charter of Justice & Progress',
    },
    role: {
      bn: 'চেয়ারম্যান পদপ্রার্থী, ১০ নং পাহাড়পুর ইউনিয়ন',
      en: 'Chairman Candidate, 10 No. Paharpur Union',
    },
    location: { bn: '১০ নং পাহাড়পুর ইউনিয়ন, বিজয়নগর', en: '10 No. Paharpur Union, Bijoynagar' },
    summary: {
      bn: '“চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন” স্লোগানকে সামনে রেখে দুর্নীতিমুক্ত ইউনিয়ন পরিষদ, হয়রানিমুক্ত জন্মনিবন্ধন ও নাগরিক সনদ সেবা, শতভাগ মাদক নির্মূল, টেকসই গ্রামীণ সড়ক উন্নয়ন এবং যুবসমাজের কর্মসংস্থান সৃষ্টিই মোঃ ইসহাক সরকারের মূল লক্ষ্য।',
      en: 'Guided by the motto “Let’s Build Paharpur Union Together,” his vision centers on a transparent Union Parishad, hassle-free digital certificates, zero tolerance for narcotics, durable village roads, and dignity for every household.',
    },
    highlights: {
      bn: [
        'দুর্নীতি ও ঘুষমুক্ত স্বচ্ছ ইউনিয়ন পরিষদ এবং তাৎক্ষণিক নাগরিক সনদ সেবা',
        'সীমান্তবর্তী ও স্থানীয় এলাকায় মাদক নির্মূলে জিরো টলারেন্স এবং সামাজিক প্রতিরোধ',
        'কৃষি, শিক্ষা, স্বাস্থ্য ও যোগাযোগ ব্যবস্থায় সমন্বিত দীর্ঘমেয়াদি উন্নয়ন',
      ],
      en: [
        'Corruption-free Union Parishad with swift birth registration and citizen certificates',
        'Zero tolerance against drugs through community vigilance and youth sports',
        'Coordinated investment in village roads, farming support, schools, and clinics',
      ],
    },
    image: IMAGES.banner,
    imageCaption: {
      bn: 'অফিসিয়াল নির্বাচনী ব্যানার · সৎ, দুর্নীতিমুক্ত ও জনসেবামূলক ইউনিয়ন গড়ার লক্ষ্যে — মোহাম্মদ ইছহাক মিয়া',
      en: 'Official Election Banner · Building an Honest, Corruption-Free Union — Mohammad Eshaq Mia',
    },
  },
];

export const MANIFESTO_ITEMS: ManifestoItem[] = [
  {
    id: 'drug-free',
    number: '০১.',
    category: 'safety',
    categoryLabel: { bn: 'নিরাপত্তা ও সমাজ', en: 'Safety & Society' },
    title: {
      bn: 'শতভাগ মাদক, জুয়া ও চাঁদাবাজিমুক্ত পাহাড়পুর',
      en: '100% Drug-Free, Safe & Extortion-Free Union',
    },
    description: {
      bn: 'পাহাড়পুর ইউনিয়নের যুবসমাজকে মাদকের ভয়াবহ থাবা থেকে রক্ষা করতে প্রতিটি গ্রামে সামাজিক প্রতিরোধ কমিটি, প্রশাসন ও এলাকাবাসীর সমন্বয়ে কঠোর অবস্থান নিশ্চিত করা।',
      en: 'Establishing village vigilance committees alongside community elders and youth to eradicate narcotics, gambling, and street extortion across every ward.',
    },
    targetAreas: { bn: '১–৯ নং ওয়ার্ড · সীমান্তবর্তী ও বাজার এলাকা', en: 'Wards 1–9 · Border & Market Zones' },
    metric: { bn: 'মাদকের বিরুদ্ধে জিরো টলারেন্স নীতি', en: 'Zero-Tolerance Community Pledge' },
  },
  {
    id: 'roads',
    number: '০২.',
    category: 'infrastructure',
    categoryLabel: { bn: 'রাস্তাঘাট ও অবকাঠামো', en: 'Roads & Infrastructure' },
    title: {
      bn: 'টেকসই গ্রামীণ সড়ক, কালভার্ট ও জলাবদ্ধতা নিরসন',
      en: 'Durable Rural Roads, Culverts & Drainage',
    },
    description: {
      bn: 'মুকুন্দপুর স্টেশন সড়ক, অলিপুর, পাহাড়পুর ও প্রত্যন্ত গ্রামগুলোর কাঁচা-পাকা রাস্তা সংস্কার, ভাঙা কালভার্ট পুনর্নির্মাণ এবং বর্ষাকালীন জলাবদ্ধতা দূর করা।',
      en: 'Repairing village feeder roads linking Mukundapur Station, Olipur, and Paharpur, rebuilding damaged culverts, and clearing monsoon drainage channels.',
    },
    targetAreas: { bn: '৪১টি গ্রাম · মুকুন্দপুর ও অলিপুর সংযোগ', en: '41 Villages · Mukundapur & Olipur Links' },
    metric: { bn: 'মানসম্মত ও টেকসই কাজ নিশ্চিতকরণ', en: 'Quality-Audited Rural Works' },
  },
  {
    id: 'transparent-up',
    number: '০৩.',
    category: 'governance',
    categoryLabel: { bn: 'স্বচ্ছ ইউনিয়ন পরিষদ', en: 'Transparent Governance' },
    title: {
      bn: 'দুর্নীতিমুক্ত, ইনসাফভিত্তিক ও ডিজিটাল নাগরিক সেবা',
      en: 'Corruption-Free & Fair Union Parishad Services',
    },
    description: {
      bn: 'জন্মনিবন্ধন, ওয়ারিশ সনদ, নাগরিকত্ব সনদ, বয়স্ক-বিধবা ভাতা ও সরকারি বরাদ্দ বণ্টনে কোনো ধরনের ঘুষ বা হয়রানি ছাড়া ন্যায্য ও স্বচ্ছ সেবা নিশ্চিত করা।',
      en: 'Delivering birth certificates, inheritance documents, and social safety allowances promptly without bribes, favoritism, or unnecessary delays.',
    },
    targetAreas: { bn: '১০ নং পাহাড়পুর ইউনিয়ন পরিষদ কার্যালয়', en: '10 No. Paharpur Union Parishad' },
    metric: { bn: 'উন্মুক্ত বাজেট ও জবাবদিহিতা', en: 'Open Budget & Accountability' },
  },
  {
    id: 'youth-moral',
    number: '০৪.',
    category: 'youth',
    categoryLabel: { bn: 'যুবসমাজ ও শিক্ষা', en: 'Youth & Education' },
    title: {
      bn: 'তরুণদের দক্ষতা উন্নয়ন, ক্রীড়া ও মানসম্মত শিক্ষা',
      en: 'Youth Skill Training, Sports & Quality Education',
    },
    description: {
      bn: 'স্কুল-মাদ্রাসার শিক্ষার মানোন্নয়ন, মেধাবী ও দরিদ্র শিক্ষার্থীদের বৃত্তি সহায়তা, খেলার মাঠ সংরক্ষণ এবং তরুণদের আইটি ও কারিগরি প্রশিক্ষণে উদ্বুদ্ধ করা।',
      en: 'Supporting schools and madrasas, offering scholarships for deserving students, protecting playgrounds, and creating vocational and IT skill pathways.',
    },
    targetAreas: { bn: 'শিক্ষাপ্রতিষ্ঠান ও যুবসমাজ · সমগ্র ইউনিয়ন', en: 'Schools & Youth · Entire Union' },
    metric: { bn: 'আদর্শ ও দক্ষ প্রজন্ম গঠন', en: 'Empowered Next Generation' },
  },
  {
    id: 'agriculture-market',
    number: '০৫.',
    category: 'infrastructure',
    categoryLabel: { bn: 'কৃষি ও হাট-বাজার', en: 'Agriculture & Markets' },
    title: {
      bn: 'কৃষকের ন্যায্য অধিকার ও আধুনিক হাট-বাজার ব্যবস্থাপনা',
      en: 'Farmer Support & Modern Local Markets',
    },
    description: {
      bn: 'বিজয়নগরের বিখ্যাত লিচু ও কৃষি উৎপাদনকারীদের সার-বীজ-সেচ সুবিধা নিশ্চিত করা এবং মুকুন্দপুর স্টেশন ও তোফায়েলনগর বাজারের পরিচ্ছন্নতা ও নিরাপত্তা উন্নয়ন।',
      en: 'Supporting Bijoynagar’s renowned lychee and crop farmers with fair agricultural inputs while modernizing sanitation and safety in Mukundapur and Tofayelnagar markets.',
    },
    targetAreas: { bn: 'মুকুন্দপুর স্টেশন বাজার · তোফায়েলনগর বাজার', en: 'Mukundapur & Tofayelnagar Bazars' },
    metric: { bn: '৫টি হাট-বাজার ও কৃষি উন্নয়ন', en: '5 Local Markets & Agri Care' },
  },
  {
    id: 'health-justice',
    number: '০৬.',
    category: 'governance',
    categoryLabel: { bn: 'স্বাস্থ্য ও সামাজিক ন্যায়বিচার', en: 'Health & Social Justice' },
    title: {
      bn: 'সহজলভ্য প্রাথমিক স্বাস্থ্যসেবা ও নিরপেক্ষ গ্রাম আদালত',
      en: 'Accessible Primary Health & Impartial Village Justice',
    },
    description: {
      bn: 'কমিউনিটি ক্লিনিকগুলো সচল রাখা, মা-শিশু ও প্রবীণদের চিকিৎসায় সহায়তা এবং পারিবারিক ও জমি-সংক্রান্ত বিরোধের নিরপেক্ষ, ন্যায্য সামাজিক মীমাংসা নিশ্চিত করা।',
      en: 'Revitalizing community health clinics for mothers and elders while ensuring fair, impartial local dispute resolution through an honest village court.',
    },
    targetAreas: { bn: 'সকল ওয়ার্ড ও কমিউনিটি ক্লিনিক', en: 'All Wards & Community Clinics' },
    metric: { bn: 'সবার জন্য সমান মর্যাদা ও ইনসাফ', en: 'Equal Dignity & Justice for All' },
  },
];

export const AREA_WARD_PROFILES: AreaWardProfile[] = [
  {
    id: 'mukundapur',
    name: { bn: 'মুকুন্দপুর ও অলিপুর অঞ্চল', en: 'Mukundapur & Olipur Zone' },
    wards: { bn: 'মুকুন্দপুর · অলিপুর · ভিটিদাউদপুর · শলীফপুর', en: 'Mukundapur · Olipur · Bhitidaudpur · Shalifpur' },
    focusTitle: {
      bn: 'স্টেশন বাজার উন্নয়ন, সংযোগ সড়ক ও নাগরিক সেবা কেন্দ্র',
      en: 'Station Market Upgrade, Connector Roads & Civic Access',
    },
    priorities: {
      bn: [
        'মুকুন্দপুর রেলওয়ে স্টেশন বাজারের ড্রেনেজ, আলোকায়ন ও ব্যবসায়ীদের নিরাপত্তা',
        'অলিপুর ইউনিয়ন কেন্দ্র ও আশপাশের সড়কগুলোর টেকসই সংস্কার',
        'যাত্রী ও স্থানীয় শিক্ষার্থীদের নিরাপদ যাতায়াত ও যানজট নিরসন',
      ],
      en: [
        'Upgraded drainage, street lighting, and merchant security at Mukundapur Station Bazar',
        'Durable road repairs connecting Olipur Union headquarters and neighboring villages',
        'Safe daily commuting routes for students, traders, and rail passengers',
      ],
    },
  },
  {
    id: 'paharpur',
    name: { bn: 'পাহাড়পুর ও দাড়িয়াপুর অঞ্চল', en: 'Paharpur & Dariapur Zone' },
    wards: { bn: 'পাহাড়পুর · দাড়িয়াপুর · খাটিংগা · লতিফপুর · ঘনেশপুর', en: 'Paharpur · Dariapur · Khatinga · Latifpur' },
    focusTitle: {
      bn: 'শিক্ষা, গ্রামীণ সড়ক প্রশস্তকরণ ও মাদকমুক্ত পাড়া',
      en: 'Education Quality, Village Roads & Drug-Free Neighborhoods',
    },
    priorities: {
      bn: [
        'পাহাড়পুর, দাড়িয়াপুর ও ভাটিরপাড়ার অভ্যন্তরীণ রাস্তাঘাট ও কালভার্ট মেরামত',
        'স্থানীয় স্কুল, মাদ্রাসা ও খেলার মাঠের পরিবেশ উন্নয়ন',
        'তরুণদের নিয়ে ক্রীড়া, পাঠাগার ও মাদকবিরোধী সামাজিক কমিটি গঠন',
      ],
      en: [
        'Rebuilding internal roads and culverts across Paharpur, Dariapur, and Bhatirpara',
        'Improving facilities for local schools, madrasas, and community sports grounds',
        'Youth sports clubs and village anti-drug awareness committees',
      ],
    },
  },
  {
    id: 'tofayelnagar',
    name: { bn: 'তোফায়েলনগর ও জয়পুর অঞ্চল', en: 'Tofayelnagar & Joypur Zone' },
    wards: { bn: 'জয়পুর · সহদেবপুর · দৌলতপুর · মহব্বতপুর · আলাকপুর', en: 'Joypur · Sahadebpur · Daulatpur · Alakpur' },
    focusTitle: {
      bn: 'হাট-বাজার আধুনিকায়ন, কৃষি সহায়তা ও নিরাপদ বাণিজ্য',
      en: 'Market Modernization, Farmer Aid & Safe Trade',
    },
    priorities: {
      bn: [
        'তোফায়েলনগর বাজারের বর্জ্য ব্যবস্থাপনা, শেড ও বিশুদ্ধ পানির সুব্যবস্থা',
        'স্থানীয় কৃষক ও ফলের বাগান চাষিদের ন্যায্য বিপণন সহায়তা',
        'চাঁদাবাজিমুক্ত বাজার পরিবেশ ও ক্ষুদ্র ব্যবসায়ীদের সুরক্ষা',
      ],
      en: [
        'Clean water, market sheds, and proper sanitation at Tofayelnagar Bazar',
        'Better agricultural transport and marketing access for local growers',
        'Extortion-free market governance protecting small shopkeepers',
      ],
    },
  },
  {
    id: 'nayanpur',
    name: { bn: 'নয়নপুর ও মধুপুর অঞ্চল', en: 'Nayanpur & Madhupur Zone' },
    wards: { bn: 'নয়নপুর · মধুপুর · অনন্তপুর · কামালপুর · ঘিলামুড়া', en: 'Nayanpur · Madhupur · Anantapur · Kamalpur' },
    focusTitle: {
      bn: 'বর্ষাকালীন যোগাযোগ রক্ষা, স্বাস্থ্যসেবা ও বিশুদ্ধ পানি',
      en: 'All-Weather Connectivity, Clinics & Clean Water',
    },
    priorities: {
      bn: [
        'নয়নপুর, অনন্তপুর ও মাধবেরবাগ এলাকায় নিরাপদ পানির টিউবওয়েল স্থাপন',
        'প্রাথমিক স্বাস্থ্যকেন্দ্রে মা-শিশু ও প্রবীণদের নিয়মিত চিকিৎসাসেবা নিশ্চিত করা',
        'বর্ষায় তলিয়ে যাওয়া নিচু রাস্তাগুলো উঁচু করে পাকা করার উদ্যোগ',
      ],
      en: [
        'Expanding clean drinking water access across Nayanpur, Anantapur, and Madhaberbag',
        'Regular maternal and senior checkups through active community clinics',
        'Elevating low-lying monsoon-affected village roads for year-round travel',
      ],
    },
  },
  {
    id: 'goalanagar',
    name: { bn: 'গোয়ালনগর, চানপুর ও সীমান্তবর্তী গ্রাম', en: 'Goalanagar, Chanpur & Border Villages' },
    wards: { bn: 'গোয়ালনগর · সেজামুড়া · চানপুর · নজরপুর · লক্ষীপুর · বামুটিয়া', en: 'Goalanagar · Sejamura · Chanpur · Bamutia' },
    focusTitle: {
      bn: 'সীমান্তবর্তী নিরাপত্তা, সামাজিক সম্প্রীতি ও প্রান্তিক উন্নয়ন',
      en: 'Border-Area Safety, Harmony & Inclusive Growth',
    },
    priorities: {
      bn: [
        'সীমান্তবর্তী গ্রামগুলোতে মাদক ও চোরাচালান প্রতিরোধে কঠোর সামাজিক অবস্থান',
        'শ্যামপুর, রূপা, ধোরানাল, মনিপুর, জলিলপুর ও ছানীপুরে সুষম উন্নয়ন বরাদ্দ',
        'দরিদ্র ও শ্রমজীবী পরিবারগুলোর জন্য শতভাগ স্বচ্ছ ভাতা তালিকা প্রণয়ন',
      ],
      en: [
        'Strong community stand against border narcotics and smuggling',
        'Equitable development funding for Shyampur, Rupa, Dhoranal, Manipur, and Jalilpur',
        'Fair, verified social safety-net lists reaching every deserving household',
      ],
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-banner',
    figureNumber: { bn: 'চিত্র ০১', en: 'Fig. 01' },
    category: 'branding',
    categoryLabel: { bn: 'অফিসিয়াল ব্যানার', en: 'Official Banner' },
    title: {
      bn: 'সৎ, দুর্নীতিমুক্ত ও জনসেবামূলক ইউনিয়ন গড়ার লক্ষ্যে — চেয়ারম্যান পদপ্রার্থী মোহাম্মদ ইছহাক মিয়া',
      en: 'Official Campaign Banner — Chairman Candidate Mohammad Eshaq Mia',
    },
    location: { bn: '১০ নং পাহাড়পুর ইউনিয়ন, বিজয়নগর', en: '10 No. Paharpur Union, Bijoynagar' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: 'আসন্ন ১০ নং পাহাড়পুর ইউনিয়ন পরিষদ নির্বাচনে সৎ, দুর্নীতিমুক্ত ও জনসেবামূলক ইউনিয়ন গড়ার প্রত্যয়ে অফিসিয়াল নির্বাচনী ব্যানার।',
      en: 'Official campaign banner for the upcoming 10 No. Paharpur Union Parishad election.',
    },
    src: IMAGES.banner,
    aspect: 'wide',
  },
  {
    id: 'g-brand',
    figureNumber: { bn: 'চিত্র ০২', en: 'Fig. 02' },
    category: 'branding',
    categoryLabel: { bn: 'অফিসিয়াল লোগো', en: 'Official Emblem' },
    title: {
      bn: '“চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন” — অফিসিয়াল প্রচারাভিযান লোগো',
      en: '“Let’s Build Paharpur Union Together” — Official Campaign Emblem',
    },
    location: { bn: '১০ নং পাহাড়পুর ইউনিয়ন, বিজয়নগর', en: '10 No. Paharpur Union, Bijoynagar' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: '১০ নং পাহাড়পুর ইউনিয়ন চেয়ারম্যান পদপ্রার্থী মোঃ ইসহাক সরকারের অফিসিয়াল লোগো ও নির্বাচনী প্রত্যয়।',
      en: 'Official campaign emblem of Md Eshaq Sarker, Chairman Candidate for 10 No. Paharpur Union.',
    },
    src: IMAGES.logo,
    aspect: 'square',
  },
  {
    id: 'g2',
    figureNumber: { bn: 'চিত্র ০৩', en: 'Fig. 03' },
    category: 'outreach',
    categoryLabel: { bn: 'গণসংযোগ', en: 'Outreach' },
    title: {
      bn: 'মুকুন্দপুর স্টেশন বাজার ও তোফায়েলনগর বাজারে গণসংযোগ',
      en: 'Grassroots Outreach Across Local Markets & Villages',
    },
    location: { bn: 'মুকুন্দপুর ও তোফায়েলনগর, পাহাড়পুর', en: 'Mukundapur & Tofayelnagar, Paharpur' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: 'স্থানীয় ব্যবসায়ী, মুরুব্বি ও সাধারণ মানুষের সঙ্গে সরাসরি কুশল বিনিময় এবং এলাকার সমস্যার কথা শোনা।',
      en: 'Listening directly to local elders, farmers, and merchants across Paharpur Union.',
    },
    src: IMAGES.outreach,
    aspect: 'standard',
  },
  {
    id: 'g3',
    figureNumber: { bn: 'চিত্র ০৪', en: 'Fig. 04' },
    category: 'assembly',
    categoryLabel: { bn: 'মতবিনিময়', en: 'Community Dialogue' },
    title: {
      bn: 'পাহাড়পুরের তরুণ ও সচেতন নাগরিকদের সঙ্গে উন্নয়ন সংলাপ',
      en: 'Development Roundtable with Paharpur Youth & Organizers',
    },
    location: { bn: 'পাহাড়পুর ইউনিয়ন, বিজয়নগর', en: 'Paharpur Union, Bijoynagar' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: 'মাদকমুক্ত সমাজ, ক্রীড়া, শিক্ষা ও স্বচ্ছ ইউনিয়ন পরিষদ গড়ার লক্ষ্যে তরুণ সংগঠকদের সঙ্গে মতবিনিময়।',
      en: 'Collaborative planning session with youth leaders on education, sports, and clean union governance.',
    },
    src: IMAGES.youth,
    aspect: 'standard',
  },
  {
    id: 'g4',
    figureNumber: { bn: 'চিত্র ০৫', en: 'Fig. 05' },
    category: 'welfare',
    categoryLabel: { bn: 'সমাজসেবা', en: 'Social Welfare' },
    title: {
      bn: 'প্রান্তিক ও অসহায় মানুষের পাশে মানবিক সহায়তা কার্যক্রম',
      en: 'Humanitarian Care & Neighborhood Support Initiative',
    },
    location: { bn: '১০ নং পাহাড়পুর ইউনিয়ন', en: '10 No. Paharpur Union' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: 'স্বেচ্ছাসেবকদের সঙ্গে নিয়ে ইউনিয়নের প্রবীণ ও অসহায় পরিবারগুলোর মাঝে ভালোবাসা ও সহায়তা পৌঁছে দেওয়া।',
      en: 'Local volunteers delivering essential care parcels with respect and dignity to elderly residents.',
    },
    src: IMAGES.welfare,
    aspect: 'standard',
  },
  {
    id: 'g5',
    figureNumber: { bn: 'চিত্র ০৬', en: 'Fig. 06' },
    category: 'assembly',
    categoryLabel: { bn: 'জনসভা', en: 'Public Gathering' },
    title: {
      bn: 'ইনসাফভিত্তিক সমাজ গঠনে সুধী সমাবেশ ও জনসভা',
      en: 'Public Assembly for Just & Accountable Local Leadership',
    },
    location: { bn: 'বিজয়নগর, ব্রাহ্মণবাড়িয়া', en: 'Bijoynagar, Brahmanbaria' },
    date: { bn: '২০২৬', en: '2026' },
    caption: {
      bn: 'উপজেলা ও ইউনিয়ন পর্যায়ের নেতা-কর্মী এবং সর্বস্তরের জনগণের উপস্থিতিতে উন্নয়ন ও সংস্কারের অঙ্গীকার।',
      en: 'Addressing citizens and local leaders on building an ethical, transparent union administration.',
    },
    src: IMAGES.rally,
    aspect: 'wide',
  },
];

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: 'mukundapur-outreach',
    tier: 'lead',
    source: { bn: 'ভয়েস অব ব্রাহ্মণবাড়িয়া ২৪ · দৈনিক কুমিল্লার প্রতিচ্ছবি', en: 'Voice of Brahmanbaria 24 · Daily Cumillar Protichobi' },
    date: { bn: '২০২৬', en: '2026' },
    readTime: { bn: '৩ মিনিট পাঠ', en: '3 min read' },
    title: {
      bn: 'মুকুন্দপুর স্টেশন ও তোফায়েলনগর বাজারে মোঃ ইসহাক সরকারের ব্যাপক গণসংযোগ',
      en: 'Md Eshaq Sarker Leads Massive Grassroots Outreach in Mukundapur & Tofayelnagar',
    },
    deck: {
      bn: '১০ নং পাহাড়পুর ইউনিয়নকে মাদকমুক্ত, দুর্নীতিমুক্ত ও মডেল ইউনিয়ন হিসেবে গড়ে তোলার অঙ্গীকার নিয়ে প্রতিটি বাজার ও গ্রামে গণসংযোগ করছেন চেয়ারম্যান পদপ্রার্থী মোঃ ইসহাক সরকার।',
      en: 'Promising a drug-free, transparent, and model union council, Chairman candidate Md Eshaq Sarker is engaging directly with residents across local markets and villages.',
    },
    image: IMAGES.banner,
    quote: {
      bn: '“চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন—আমাদের লক্ষ্য কোনো ব্যক্তিগত স্বার্থ নয়; বরং প্রতিটি ওয়ার্ডে ইনসাফ, স্বচ্ছতা, মাদকমুক্ত পরিবেশ ও টেকসই উন্নয়ন নিশ্চিত করা।”',
      en: '“Let’s build Paharpur Union together—our goal is not personal gain, but justice, transparency, a drug-free society, and durable development in every ward.”',
    },
    fullText: {
      bn: [
        'ব্রাহ্মণবাড়িয়া জেলার বিজয়নগর উপজেলার ১০ নং পাহাড়পুর ইউনিয়ন পরিষদ নির্বাচনকে সামনে রেখে মুকুন্দপুর রেলওয়ে স্টেশন বাজার, তোফায়েলনগর বাজারসহ ইউনিয়নের বিভিন্ন গুরুত্বপূর্ণ এলাকায় ব্যাপক গণসংযোগ করেছেন চেয়ারম্যান পদপ্রার্থী ও বিজয়নগর উপজেলা জামায়াতের সহকারী সেক্রেটারি মোঃ ইসহাক সরকার।',
        'গণসংযোগকালে তিনি স্থানীয় ব্যবসায়ী, কৃষক, শ্রমজীবী ও তরুণ ভোটারদের সঙ্গে কুশল বিনিময় করেন এবং এলাকার রাস্তাঘাট, জলাবদ্ধতা, শিক্ষা ও নাগরিক সেবার সমস্যাগুলো মনোযোগ দিয়ে শোনেন।',
        'এ সময় তিনি বলেন, নির্বাচিত হলে ১০ নং পাহাড়পুর ইউনিয়নকে মাদক, সন্ত্রাস ও চাঁদাবাজিমুক্ত করে একটি ইনসাফভিত্তিক ও আধুনিক মডেল ইউনিয়নে রূপান্তর করতে সবাইকে সঙ্গে নিয়ে কাজ করবেন।',
      ],
      en: [
        'Ahead of the 10 No. Paharpur Union Parishad election in Bijoynagar, Brahmanbaria, Chairman candidate and Upazila Jamaat Assistant Secretary Md Eshaq Sarker conducted extensive door-to-door outreach across Mukundapur Railway Station Bazar, Tofayelnagar Bazar, and surrounding villages.',
        'Speaking directly with traders, farmers, elders, and young voters, he listened closely to everyday concerns regarding village roads, drainage, education, and fair access to Union Parishad services.',
        'He reaffirmed his pledge to unite residents of all walks of life to eliminate narcotics and corruption and transform 10 No. Paharpur into a model union built on justice.',
      ],
    },
  },
  {
    id: 'drug-free-pledge',
    tier: 'feature',
    source: { bn: 'দৈনিক বাংলা সংবাদ', en: 'Daily Bangla Sangbad' },
    date: { bn: '২০২৬', en: '2026' },
    readTime: { bn: '২ মিনিট পাঠ', en: '2 min read' },
    title: {
      bn: 'যুবসমাজকে সঠিক পথে ফেরাতে মাদক নির্মূল ও ক্রীড়া-শিক্ষায় জোর',
      en: 'Emphasis on Drug Eradication, Youth Guidance & Education',
    },
    deck: {
      bn: 'পাহাড়পুর ইউনিয়নের প্রতিটি গ্রামে সচেতন নাগরিক ও অভিভাবকদের নিয়ে মাদকবিরোধী সামাজিক আন্দোলন গড়ার ঘোষণা।',
      en: 'Announced village-level civic solidarity with parents and educators to protect youth from narcotics.',
    },
    fullText: {
      bn: [
        'পাহাড়পুর ইউনিয়নের বিভিন্ন ওয়ার্ডে মতবিনিময় সভায় মোঃ ইসহাক সরকার বলেন, একটি সুন্দর ও নিরাপদ সমাজ গড়তে হলে সবার আগে তরুণ প্রজন্মকে মাদক ও অপসংস্কৃতি থেকে রক্ষা করতে হবে।',
        'তিনি প্রতিটি ওয়ার্ডে খেলার মাঠ সংরক্ষণ, নৈতিক ও কারিগরি শিক্ষার প্রসার এবং অভিভাবক-যুবকদের সমন্বয়ে মাদকমুক্ত পাহাড়পুর গড়ার সুনির্দিষ্ট পরিকল্পনার কথা তুলে ধরেন।',
      ],
      en: [
        'Addressing residents across Paharpur Union, Md Eshaq Sarker stressed that building a safe and prosperous community starts with protecting youth from drugs and harmful influences.',
        'He outlined plans to preserve community playgrounds, encourage moral and vocational education, and build strong village vigilance alongside families.',
      ],
    },
  },
  {
    id: 'infrastructure-justice',
    tier: 'feature',
    source: { bn: 'আঞ্চলিক সংবাদ আর্কাইভ', en: 'Regional Press Archive' },
    date: { bn: '২০২৬', en: '2026' },
    readTime: { bn: '২ মিনিট পাঠ', en: '2 min read' },
    title: {
      bn: 'রাস্তাঘাটের টেকসই উন্নয়ন ও ঘুষমুক্ত ইউনিয়ন পরিষদ গড়ার প্রত্যয়',
      en: 'Pledge for Durable Village Roads & Bribe-Free Union Parishad',
    },
    deck: {
      bn: 'সরকারি বরাদ্দের শতভাগ স্বচ্ছ ব্যবহার এবং ৪১টি গ্রামে সুষম উন্নয়নের অঙ্গীকার।',
      en: 'Commitment to transparent public budgets and equitable road development across all 41 villages.',
    },
    fullText: {
      bn: [
        'সাধারণ মানুষের নাগরিক সনদ, জন্মনিবন্ধন এবং বয়স্ক-বিধবা ভাতা প্রাপ্তিতে কোনো ধরনের হয়রানি বরদাশত করা হবে না বলে ঘোষণা দিয়েছেন মোঃ ইসহাক সরকার।',
        'পাশাপাশি পাহাড়পুর ইউনিয়নের ৪১টি গ্রামের অবহেলিত সড়ক ও কালভার্টগুলোকে অগ্রাধিকার ভিত্তিতে টেকসইভাবে সংস্কার করার প্রতিশ্রুতি দেন তিনি।',
      ],
      en: [
        'Md Eshaq Sarker pledged that citizens will never face harassment or hidden fees when obtaining birth registrations, certificates, or social welfare allowances.',
        'He further committed to auditing and upgrading neglected village roads and culverts across all 41 villages of 10 No. Paharpur Union.',
      ],
    },
  },
  {
    id: 'official-branding-launch',
    tier: 'brief',
    source: { bn: 'অফিসিয়াল প্রচার সেল · পাহাড়পুর', en: 'Official Campaign Desk · Paharpur' },
    date: { bn: '২০২৬', en: '2026' },
    readTime: { bn: '১ মিনিট পাঠ', en: '1 min read' },
    title: {
      bn: '“চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন” স্লোগানে ডিজিটাল নাগরিক সংযোগ চালু',
      en: 'Launch of Digital Citizen Portal Under “Let’s Build Paharpur Union Together”',
    },
    deck: {
      bn: 'দেশ ও প্রবাসে থাকা পাহাড়পুর ইউনিয়নের সকল মানুষের মতামত ও পরামর্শ সরাসরি গ্রহণের উদ্যোগ।',
      en: 'Enabling Paharpur residents at home and expatriates abroad to share ward concerns and join as volunteers.',
    },
    fullText: {
      bn: [
        'পাহাড়পুর ইউনিয়নের ৯টি ওয়ার্ডের বাসিন্দা এবং প্রবাসে অবস্থানরত ভাই-বোনদের সঙ্গে সরাসরি যোগাযোগ রক্ষার জন্য অফিসিয়াল ফেসবুক পেজ ও ওয়েব পোর্টালের মাধ্যমে নাগরিক মতামত গ্রহণ কার্যক্রম চালু করা হয়েছে।',
        'যেকোনো নাগরিক এলাকার সমস্যা, উন্নয়ন প্রস্তাবনা অথবা স্বেচ্ছাসেবক হিসেবে যুক্ত হওয়ার আবেদন সরাসরি এই পোর্টালের মাধ্যমে পাঠাতে পারবেন।',
      ],
      en: [
        'To stay closely connected with residents across all 9 wards and Paharpur expatriates worldwide, the official digital desk and Facebook channel now welcome direct suggestions and volunteer sign-ups.',
      ],
    },
  },
];

export const WARDS_LIST = [
  { bn: '১ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 01 — 10 No. Paharpur Union' },
  { bn: '২ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 02 — 10 No. Paharpur Union' },
  { bn: '৩ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 03 — 10 No. Paharpur Union' },
  { bn: '৪ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 04 — 10 No. Paharpur Union' },
  { bn: '৫ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 05 — 10 No. Paharpur Union' },
  { bn: '৬ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 06 — 10 No. Paharpur Union' },
  { bn: '৭ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 07 — 10 No. Paharpur Union' },
  { bn: '৮ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 08 — 10 No. Paharpur Union' },
  { bn: '৯ নং ওয়ার্ড — ১০ নং পাহাড়পুর ইউনিয়ন', en: 'Ward 09 — 10 No. Paharpur Union' },
  { bn: 'বিজয়নগর উপজেলা / প্রবাসী পাহাড়পুরবাসী', en: 'Bijoynagar Upazila / Expatriate Supporter' },
];
