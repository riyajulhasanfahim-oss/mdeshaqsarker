import { ArrowUpRight, Globe } from 'lucide-react';
import { HERO_METRICS, IMAGES, Language, OFFICIAL_LINKS } from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onToggleLang: () => void;
}

export function HeroSection({ lang, onToggleLang }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-stone-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Subtle Editorial Context Bar & Language Switch (Outside Header) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-200/80 text-xs sm:text-[13px] text-[#57534E]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#14532D]">
              {lang === 'bn' ? 'অফিসিয়াল নাগরিক পোর্টাল' : 'Official Civic Monograph'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'bn'
                ? 'আহ্বায়ক, ঢাকা মহানগর দক্ষিণ — জাতীয় নাগরিক পার্টি (এনসিপি)'
                : 'Convener, Dhaka Metropolitan South — National Citizen Party (NCP)'}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              {lang === 'bn' ? 'পুরান ঢাকা ও ঢাকা-৭' : 'Old Dhaka & Dhaka-7'}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#18181B] bg-[#EFECE6] hover:bg-stone-200/90 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#14532D]" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
        </div>

        {/* 2-Column Asymmetric Split Hero (items-stretch for crisp balance) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#14532D] mb-4">
                {lang === 'bn'
                  ? 'বংশাল · লালবাগ · কামরাঙ্গীরচর · চকবাজার · কোতোয়ালি'
                  : 'Bangshal · Lalbagh · Kamrangirchar · Chawkbazar · Kotwali'}
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4.3vw,3.65rem)] leading-[1.18] font-semibold tracking-tight text-[#18181B] max-w-2xl">
                {lang === 'bn'
                  ? 'পুরান ঢাকার মাটি ও মানুষের অধিকারের নির্ভীক কণ্ঠস্বর'
                  : 'A Steadfast Voice for Old Dhaka and Citizen-Led Governance'}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#44403C] max-w-[64ch]">
                {lang === 'bn'
                  ? 'দীর্ঘ রাজপথের সংগ্রাম, তিন শতাধিক রাজনৈতিক মামলার অগ্নিপরীক্ষা এবং পুরান ঢাকার মানুষের অকৃত্রিম ভালোবাসা নিয়ে নতুন রাজনৈতিক সংস্কৃতি বিনির্মাণে অঙ্গীকারবদ্ধ মোহাম্মদ ইসহাক সরকার। জাতীয় নাগরিক পার্টির (এনসিপি) ঢাকা মহানগর দক্ষিণের আহ্বায়ক হিসেবে দুর্নীতিমুক্ত, নিরাপদ ও জনবান্ধব ঢাকা গড়াই তাঁর লক্ষ্য।'
                  : 'Rooted in the historic neighborhoods of Bangshal and Lalbagh, Mohammad Ishaq Sarker brings decades of grassroots organizing and resilience through over 300 political cases to his role as Convener of the National Citizen Party (NCP) Dhaka Metropolitan South—committed to accountable, extortion-free civic leadership.'}
              </p>

              {/* Primary + Secondary Action */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#connect"
                  className="inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'নাগরিক মতামত পাঠান' : 'Send Citizen Message'}
                </a>

                <a
                  href={OFFICIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-[15px] font-medium text-[#18181B] border border-stone-300 hover:border-[#18181B] hover:bg-[#EFECE6]/60 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {lang === 'bn' ? 'ফেসবুক পেজ ভিজিট করুন' : 'Visit Official Facebook'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#14532D]" />
                </a>
              </div>
            </div>

            {/* Quiet Editorial Statement at Base of Left Column */}
            <div className="mt-10 pt-6 border-t border-stone-200/90">
              <p className="font-serif italic text-[17px] leading-relaxed text-[#27272A]">
                {lang === 'bn'
                  ? '“রাজনীতি ক্ষমতার দাপট দেখানোর মাধ্যম নয়; রাজনীতি হলো প্রতিটি ওয়ার্ডের সাধারণ মানুষের সুখ-দুঃখে নীরবে ও সাহসের সঙ্গে পাশে দাঁড়ানোর অঙ্গীকার।”'
                  : '“Politics is not an instrument of privilege; it is the quiet, courageous discipline of standing with everyday citizens in every ward.”'}
              </p>
              <p className="mt-2 text-xs text-[#57534E]">
                {lang === 'bn'
                  ? '— মোহাম্মদ ইসহাক সরকার · আহ্বায়ক, এনসিপি ঢাকা মহানগর দক্ষিণ'
                  : '— Mohammad Ishaq Sarker · Convener, NCP Dhaka Metropolitan South'}
              </p>
            </div>
          </div>

          {/* Right Framed Editorial Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex flex-col h-full">
              <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-0 overflow-hidden rounded-lg bg-[#EFECE6] border border-stone-200">
                <ResilientImage
                  src={IMAGES.portrait}
                  alt={
                    lang === 'bn'
                      ? 'মোহাম্মদ ইসহাক সরকার — পুরান ঢাকা ও ঢাকা মহানগর দক্ষিণ'
                      : 'Mohammad Ishaq Sarker portrait in Old Dhaka'
                  }
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="মোহাম্মদ ইসহাক সরকার"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#57534E]">
                <span className="font-serif italic">
                  {lang === 'bn'
                    ? 'চিত্র ০১ · পুরান ঢাকার ঐতিহ্যবাহী প্রাঙ্গণে নাগরিক প্রত্যয়'
                    : 'Fig. 01 · Editorial portrait framed by Old Dhaka heritage arches'}
                </span>
                <span className="whitespace-nowrap shrink-0 tabular-nums">
                  {lang === 'bn' ? 'ঢাকা · ২০২৬' : 'Dhaka · 2026'}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Milestone Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-stone-300/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-stone-200">
          {HERO_METRICS.map((metric, idx) => (
            <div key={idx} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="font-serif text-2xl sm:text-[28px] font-semibold text-[#18181B] tabular-nums tracking-tight">
                {metric.value[lang]}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-snug text-[#57534E]">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
