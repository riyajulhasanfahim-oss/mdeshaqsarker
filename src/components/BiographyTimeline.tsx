import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  FACT_SHEET,
  Language,
  OFFICIAL_LINKS,
  TIMELINE_CHAPTERS,
} from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface BiographyTimelineProps {
  lang: Language;
}

export function BiographyTimeline({ lang }: BiographyTimelineProps) {
  const [activeChapterId, setActiveChapterId] = useState(TIMELINE_CHAPTERS[3].id);

  const activeChapter =
    TIMELINE_CHAPTERS.find((chapter) => chapter.id === activeChapterId) ||
    TIMELINE_CHAPTERS[0];

  return (
    <>
      {/* Section 1: Editorial Biography Monograph + Archival Fact Sheet */}
      <section id="biography" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="mb-10 pb-6 border-b border-stone-200">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              {lang === 'bn' ? 'অধ্যায় ০১ · পরিচিতি ও জীবনবৃত্তান্ত' : 'Chapter 01 · Biography & Profile'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B]">
              {lang === 'bn'
                ? 'বংশাল ও লালবাগের সন্তান থেকে মহানগর নেতৃত্বের পথচলা'
                : 'From Bangshal & Lalbagh Roots to Metropolitan Leadership'}
            </h2>
          </div>

          {/* 70% Main Monograph / 30% Archival Fact Sheet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6 text-[16px] leading-[1.85] text-[#27272A] max-w-[68ch]">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#14532D]">
                {lang === 'bn'
                  ? 'পুরান ঢাকার বংশাল ও লালবাগের ঐতিহ্যবাহী জনপদে জন্ম ও বেড়ে ওঠা মোহাম্মদ ইসহাক সরকার বাংলাদেশের রাজপথের রাজনীতিতে এক পরিচিত ও সাহসী নাম। ছাত্রজীবন থেকেই তিনি গণতান্ত্রিক অধিকার, তরুণ সমাজের মর্যাদা এবং সাধারণ মানুষের নাগরিক সুযোগ-সুবিধা আদায়ের সংগ্রামে সক্রিয়ভাবে যুক্ত হন। তৃণমূল থেকে উঠে এসে তিনি জাতীয়তাবাদী ছাত্রদলের কেন্দ্রীয় সাংগঠনিক সম্পাদক এবং পরবর্তীতে বাংলাদেশ জাতীয়তাবাদী যুবদলের কেন্দ্রীয় নির্বাহী কমিটির সাংগঠনিক সম্পাদকের দায়িত্ব পালন করেন।'
                  : 'Born and raised in the historic neighborhoods of Bangshal and Lalbagh in Old Dhaka, Mohammad Ishaq Sarker emerged from student activism to become one of the most recognizable grassroots organizers in metropolitan politics. Rising through dedicated field leadership, he served as Central Organizing Secretary of both Jatiyatabadi Chhatra Dal and Jatiyatabadi Jubo Dal.'}
              </p>

              <p>
                {lang === 'bn'
                  ? 'বিগত দেড় দশকের ফ্যাসিবাদবিরোধী আন্দোলনে রাজপথে সক্রিয় থাকার কারণে তাঁর বিরুদ্ধে তিন শতাধিক রাজনৈতিক মামলা দায়ের করা হয় এবং তাঁকে দীর্ঘদিন কারাবরণ ও আইনি হয়রানির মধ্য দিয়ে যেতে হয়। ৫ আগস্ট ২০২৪-এর ছাত্র-জনতার ঐতিহাসিক অভ্যুত্থানের পর তিনি অধিকাংশ রাজনৈতিক মামলা থেকে অব্যাহতি লাভ করেন। ২০২৬ সালের ত্রয়োদশ জাতীয় সংসদ নির্বাচনে পুরান ঢাকার সাধারণ মানুষের আহ্বানে সাড়া দিয়ে ঢাকা-৭ আসনে ‘ফুটবল’ প্রতীক নিয়ে স্বতন্ত্র প্রার্থী হিসেবে লড়াই করে ১১,৫১৭ ভোটারের সরাসরি আস্থা অর্জন করেন।'
                  : 'For over a decade of pro-democracy demonstrations, he endured more than 300 politically motivated legal cases and prolonged imprisonment, later receiving acquittal in most cases following the August 5, 2024 uprising. In February 2026, answering calls from local residents, he contested Dhaka-7 as an independent candidate under the Football symbol, earning 11,517 votes across 15 Old Dhaka wards.'}
              </p>

              {/* Editorial Pull Quote — Hairline Top & Bottom Rules (No border-l-4) */}
              <blockquote className="my-8 py-6 border-y border-stone-200">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#18181B]">
                  {lang === 'bn'
                    ? '“পুরান ঢাকার প্রতিটি গলির মানুষের দুঃখ-কষ্ট আমার চেনা। জলাবদ্ধতা, অগ্নিনিরাপত্তা, মাদক ও চাঁদাবাজি থেকে মুক্তি দিয়ে এই ঐতিহাসিক জনপদকে নতুন প্রজন্মের জন্য বাসযোগ্য করাই আমার জীবনের ব্রত।”'
                    : '“Every lane of Old Dhaka is home to me. Solving monsoon flooding, fire hazards, narcotics, and extortion so the next generation thrives in safety is my foremost commitment.”'}
                </p>
              </blockquote>

              <p>
                {lang === 'bn'
                  ? 'নতুন বাংলাদেশের জনআকাঙ্ক্ষা, রাষ্ট্রীয় সংস্কার এবং তারুণ্যনির্ভর স্বচ্ছ রাজনীতির ধারায় যুক্ত হয়ে ২০২৬ সালের ২৪ এপ্রিল হাজারো সমর্থকসহ তিনি আনুষ্ঠানিকভাবে জাতীয় নাগরিক পার্টিতে (এনসিপি) যোগদান করেন। এর দুই দিন পর, ২৬ এপ্রিল ২০২৬ দলটির ঢাকা মহানগর দক্ষিণ শাখার আহ্বায়কের দায়িত্ব গ্রহণ করে তিনি রাজধানীজুড়ে জনমুখী ও জবাবদিহিমূলক সংগঠন গড়ে তোলার কাজ শুরু করেন।'
                  : 'Aligned with the post-2024 movement for state reform and accountable politics, he formally joined the National Citizen Party (NCP) on April 24, 2026 alongside thousands of Dhaka-7 supporters. Two days later, on April 26, 2026, he took office as Convener of NCP’s Dhaka Metropolitan South Committee to spearhead transparent metropolitan organization.'}
              </p>
            </div>

            {/* Right Column: Museum-Grade Accession Fact Sheet (dl) */}
            <aside className="lg:col-span-5 bg-[#F9F7F3] border border-stone-200 rounded-lg p-6 sm:p-8">
              <h3 className="font-serif text-lg font-semibold text-[#18181B] pb-4 border-b border-stone-200">
                {lang === 'bn' ? 'সংক্ষিপ্ত পরিচিতি ও তথ্যপঞ্জি' : 'Official Profile Dossier'}
              </h3>

              <dl className="divide-y divide-stone-200/90 mt-2">
                {FACT_SHEET.map((item, idx) => (
                  <div key={idx} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-5 text-xs font-medium text-[#57534E]">
                      {item.label[lang]}
                    </dt>
                    <dd className="sm:col-span-7 text-sm font-medium text-[#18181B]">
                      {item.value[lang]}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={OFFICIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0F3F22] transition-colors"
                >
                  <span>
                    {lang === 'bn' ? 'ফেসবুকে ফলো করুন (@mdeshaqsarker.fb)' : 'Follow on Facebook (@mdeshaqsarker.fb)'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Political Journey Chronology */}
      <section id="journey" className="py-16 lg:py-24 border-b border-stone-200 bg-[#F9F7F3]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
                {lang === 'bn' ? 'অধ্যায় ০২ · রাজনৈতিক পথচলা' : 'Chapter 02 · Political Chronology'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B]">
                {lang === 'bn' ? 'সংগ্রাম, ত্যাগ ও নতুন নেতৃত্বের মাইলফলক' : 'Milestones of Struggle and Civic Renewal'}
              </h2>
            </div>

            <p className="text-sm text-[#57534E] max-w-md">
              {lang === 'bn'
                ? 'ছাত্ররাজনীতি থেকে শুরু করে এনসিপি ঢাকা মহানগর দক্ষিণের আহ্বায়ক—প্রতিটি অধ্যায় বিস্তারিত দেখুন।'
                : 'Explore each chapter from student organizing to leading NCP Dhaka Metropolitan South.'}
            </p>
          </div>

          {/* Interactive Chapter Selector Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'bn' ? 'রাজনৈতিক অধ্যায়সমূহ' : 'Political Chapters'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-[#EFECE6] rounded-lg mb-10"
          >
            {TIMELINE_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`text-left px-4 py-3 rounded-md transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#57534E] hover:text-[#18181B] hover:bg-white/50'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs tabular-nums">
                    <span className={isSelected ? 'text-[#14532D] font-semibold' : 'text-[#78716C]'}>
                      {chapter.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{chapter.period[lang]}</span>
                  </div>
                  <div className="mt-1 font-serif text-[15px] font-medium truncate">
                    {chapter.role[lang]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Detail Panel */}
          <div
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch bg-white border border-stone-200 rounded-lg p-6 sm:p-10"
          >
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
                  <span className="font-semibold text-[#14532D]">{activeChapter.period[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeChapter.location[lang]}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[28px] leading-snug font-semibold text-[#18181B]">
                  {activeChapter.title[lang]}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#57534E]">
                  {activeChapter.role[lang]}
                </p>

                <p className="mt-5 text-[15.5px] leading-[1.8] text-[#27272A]">
                  {activeChapter.summary[lang]}
                </p>

                <div className="mt-7 pt-6 border-t border-stone-200">
                  <h4 className="text-xs font-semibold text-[#57534E] mb-3">
                    {lang === 'bn' ? 'উল্লেখযোগ্য দিকসমূহ' : 'Key Highlights'}
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#27272A]">
                    {activeChapter.highlights[lang].map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-serif text-[#14532D] font-semibold tabular-nums shrink-0">
                          {lang === 'bn' ? `০${idx + 1}.` : `0${idx + 1}.`}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <figure className="flex flex-col h-full">
                <div className="flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-0 overflow-hidden rounded-md bg-[#EFECE6] border border-stone-200/80">
                  <ResilientImage
                    src={activeChapter.image}
                    alt={activeChapter.title[lang]}
                    className="w-full h-full object-cover"
                    fallbackTitle={activeChapter.title[lang]}
                  />
                </div>
                <figcaption className="mt-3 text-xs font-serif italic text-[#57534E]">
                  {activeChapter.imageCaption[lang]}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
