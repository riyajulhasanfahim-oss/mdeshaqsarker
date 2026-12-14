import { ArrowUpRight, Globe } from 'lucide-react';
import { BRAND_LOGO, HERO_METRICS, Language, OFFICIAL_LINKS } from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onToggleLang: () => void;
}

export function HeroSection({ lang, onToggleLang }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-stone-200 bg-[#F8FAF8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Subtle Editorial Context Bar & Language Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-200/90 text-xs sm:text-[13px] text-[#4A554E]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#D61F26]">
              {lang === 'bn' ? '১০ নং পাহাড়পুর ইউনিয়ন' : '10 No. Paharpur Union'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#04571B]">
              {lang === 'bn' ? 'চেয়ারম্যান পদপ্রার্থী' : 'Chairman Candidate'}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              {lang === 'bn' ? 'বিজয়নগর, ব্রাহ্মণবাড়িয়া' : 'Bijoynagar, Brahmanbaria'}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141A15] bg-[#EDF3EE] hover:bg-stone-200/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#04571B]" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
        </div>

        {/* 2-Column Asymmetric Split Hero (items-stretch for crisp balance) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-semibold text-[#04571B] mb-4">
                {lang === 'bn'
                  ? 'মোঃ ইসহাক সরকার · ১০ নং পাহাড়পুর ইউনিয়ন চেয়ারম্যান পদপ্রার্থী'
                  : 'Md Eshaq Sarker · Chairman Candidate, 10 No. Paharpur Union'}
              </p>

              <h1 className="font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.16] font-bold tracking-tight text-[#141A15] max-w-2xl">
                {lang === 'bn'
                  ? 'চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন'
                  : 'Let’s Build 10 No. Paharpur Union Together'}
              </h1>

              <div className="mt-4 h-1 w-20 bg-[#D61F26] rounded-xs" aria-hidden="true" />

              <p className="mt-6 text-base sm:text-[17px] leading-[1.8] text-[#37413B] max-w-[64ch]">
                {lang === 'bn'
                  ? 'ব্রাহ্মণবাড়িয়া জেলার বিজয়নগর উপজেলার ১০ নং পাহাড়পুর ইউনিয়নকে মাদকমুক্ত, দুর্নীতিমুক্ত ও ইনসাফভিত্তিক আধুনিক মডেল ইউনিয়ন হিসেবে গড়ে তোলার অঙ্গীকার। ৯টি ওয়ার্ড ও ৪১টি গ্রামের প্রতিটি মানুষের ন্যায্য অধিকার, টেকসই রাস্তাঘাট এবং স্বচ্ছ নাগরিক সেবা নিশ্চিত করাই মোঃ ইসহাক সরকারের মূল লক্ষ্য।'
                  : 'A shared commitment to transform 10 No. Paharpur Union in Bijoynagar, Brahmanbaria into a drug-free, corruption-free, and modern model union—delivering durable rural roads, fair opportunities for youth, and transparent Union Parishad services across all 9 wards and 41 villages.'}
              </p>

              {/* Primary + Secondary Action */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#connect"
                  className="inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium text-white bg-[#04571B] hover:bg-[#034114] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'আপনার মতামত জানান' : 'Share Your Suggestion'}
                </a>

                <a
                  href={OFFICIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 text-[15px] font-medium text-[#141A15] border border-stone-300 hover:border-[#04571B] hover:bg-[#EDF3EE]/70 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {lang === 'bn' ? 'ফেসবুক পেজ ভিজিট করুন' : 'Visit Official Facebook'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#D61F26]" />
                </a>
              </div>
            </div>

            {/* Quiet Editorial Statement at Base of Left Column */}
            <div className="mt-10 pt-6 border-t border-stone-200/90">
              <p className="font-serif italic text-[17px] leading-relaxed text-[#1F2922]">
                {lang === 'bn'
                  ? '“জনগণের আমানত ও আস্থা রক্ষা করে মাদকমুক্ত, নিরাপদ এবং ইনসাফভিত্তিক পাহাড়পুর ইউনিয়ন গড়তে আমি আপনাদের দোয়া ও সহযোগিতা প্রত্যাশী।”'
                  : '“With your prayers and collective partnership, we will protect public trust and build a safe, drug-free, and just Paharpur Union for every family.”'}
              </p>
              <p className="mt-2 text-xs text-[#4A554E]">
                {lang === 'bn'
                  ? '— মোঃ ইসহাক সরকার · ১০ নং পাহাড়পুর ইউনিয়ন, বিজয়নগর, ব্রাহ্মণবাড়িয়া'
                  : '— Md Eshaq Sarker · 10 No. Paharpur Union, Bijoynagar, Brahmanbaria'}
              </p>
            </div>
          </div>

          {/* Right Framed Official Campaign Emblem Showcase */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex flex-col h-full">
              <div className="relative flex-1 min-h-[360px] sm:min-h-[440px] lg:min-h-0 rounded-lg bg-white border border-stone-200 p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden">
                <div
                  className="absolute inset-x-0 top-0 h-1.5 bg-[#04571B]"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-1 bg-[#D61F26]"
                  aria-hidden="true"
                />
                <ResilientImage
                  src={BRAND_LOGO}
                  alt={
                    lang === 'bn'
                      ? 'চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন — মোঃ ইসহাক সরকার, ১০ নং পাহাড়পুর ইউনিয়ন চেয়ারম্যান পদপ্রার্থী'
                      : 'Let’s Build Paharpur Union Together — Md Eshaq Sarker Official Logo'
                  }
                  className="w-full max-w-[360px] aspect-square object-contain"
                  fallbackTitle="মোঃ ইসহাক সরকার"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#4A554E]">
                <span className="font-serif italic">
                  {lang === 'bn'
                    ? 'অফিসিয়াল প্রচারাভিযান লোগো · চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন'
                    : 'Official Campaign Emblem · 10 No. Paharpur Union'}
                </span>
                <span className="whitespace-nowrap shrink-0 tabular-nums font-medium text-[#04571B]">
                  {lang === 'bn' ? 'বিজয়নগর · ব্রাহ্মণবাড়িয়া' : 'Bijoynagar · Brahmanbaria'}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Union Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-stone-300/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-stone-200">
          {HERO_METRICS.map((metric, idx) => (
            <div key={idx} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="font-serif text-2xl sm:text-[28px] font-semibold text-[#04571B] tabular-nums tracking-tight">
                {metric.value[lang]}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-snug text-[#4A554E]">
                {metric.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
