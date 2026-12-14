import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_LOGO,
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
  const [activeChapterId, setActiveChapterId] = useState(TIMELINE_CHAPTERS[0].id);

  const activeChapter =
    TIMELINE_CHAPTERS.find((chapter) => chapter.id === activeChapterId) ||
    TIMELINE_CHAPTERS[0];

  return (
    <>
      {/* Section 1: Editorial Biography Monograph + Official Candidate Dossier */}
      <section id="biography" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="mb-10 pb-6 border-b border-stone-200">
            <p className="text-xs font-semibold text-[#04571B] tracking-wide mb-2">
              {lang === 'bn' ? 'অধ্যায় ০১ · পরিচিতি ও জীবনবৃত্তান্ত' : 'Chapter 01 · Candidate Profile'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141A15]">
              {lang === 'bn'
                ? '১০ নং পাহাড়পুর ইউনিয়নের মানুষের আস্থার প্রতীক মোঃ ইসহাক সরকার'
                : 'A Trusted Grassroots Voice for 10 No. Paharpur Union'}
            </h2>
          </div>

          {/* 70% Main Monograph / 30% Official Candidate Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6 text-[16px] leading-[1.85] text-[#222B24] max-w-[68ch]">
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#04571B]">
                {lang === 'bn'
                  ? 'ব্রাহ্মণবাড়িয়া জেলার বিজয়নগর উপজেলার ঐতিহ্যবাহী ১০ নং পাহাড়পুর ইউনিয়নের মানুষের অতি পরিচিত ও প্রিয় মুখ মোঃ ইসহাক সরকার। দীর্ঘকাল ধরে স্থানীয় সমাজসেবা, নৈতিক মূল্যবোধের বিকাশ এবং জনসাধারণের ন্যায্য অধিকার প্রতিষ্ঠার কাজে নিজেকে নিবেদিত রেখেছেন। বিজয়নগর উপজেলা জামায়াতে ইসলামীর সহকারী সেক্রেটারি হিসেবে দায়িত্ব পালনের পাশাপাশি তিনি ইউনিয়নের ৯টি ওয়ার্ড ও ৪১টি গ্রামের মানুষের সুখ-দুঃখের বিশ্বস্ত অংশীদার।'
                  : 'Deeply connected to the communities of 10 No. Paharpur Union in Bijoynagar Upazila, Brahmanbaria, Md Eshaq Sarker is widely respected for his approachable leadership, integrity, and dedication to public welfare. Serving as Assistant Secretary of Bijoynagar Upazila Jamaat-e-Islami, he works directly alongside residents across all 9 wards and 41 villages.'}
              </p>

              <p>
                {lang === 'bn'
                  ? 'মুকুন্দপুর রেলওয়ে স্টেশন বাজার, তোফায়েলনগর বাজার, অলিপুর, পাহাড়পুর ও দাড়িয়াপুরসহ প্রতিটি জনপদে গণসংযোগকালে তিনি সাধারণ মানুষের মূল সমস্যাগুলো নিবিড়ভাবে পর্যবেক্ষণ করেছেন। মাদক নির্মূল, গ্রামীণ রাস্তাঘাট ও কালভার্টের টেকসই সংস্কার, যুবসমাজকে সঠিক পথে পরিচালনা এবং ঘুষ-হয়রানিমুক্ত ইউনিয়ন পরিষদ গড়ে তোলাই তাঁর রাজনৈতিক ও সামাজিক অঙ্গীকার।'
                  : 'Through active visits across Mukundapur Railway Station Bazar, Tofayelnagar Bazar, Olipur, Paharpur, and Dariapur, he has championed practical grassroots solutions: eradicating narcotics, repairing village roads and culverts, mentoring youth through education and sports, and ensuring fair, hassle-free Union Parishad administration.'}
              </p>

              {/* Editorial Pull Quote — Hairline Top & Bottom Rules */}
              <blockquote className="my-8 py-6 border-y border-stone-200">
                <p className="font-serif italic text-xl sm:text-2xl leading-relaxed text-[#141A15]">
                  {lang === 'bn'
                    ? '“পাহাড়পুর ইউনিয়নের উন্নয়ন কোনো একক ব্যক্তির কাজ নয়—দল-মত নির্বিশেষে সবাইকে সঙ্গে নিয়ে ইনসাফ, স্বচ্ছতা ও ভ্রাতৃত্বের বন্ধনে আমরা গড়ে তুলব স্বপ্নের ১০ নং পাহাড়পুর ইউনিয়ন।”'
                    : '“Building a better Paharpur Union is our shared duty—uniting every citizen in justice, transparency, and brotherhood to serve all 41 villages with dignity.”'}
                </p>
              </blockquote>

              <p>
                {lang === 'bn'
                  ? '“চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন” এই প্রত্যয়কে সামনে রেখে ১০ নং পাহাড়পুর ইউনিয়ন পরিষদ নির্বাচনে চেয়ারম্যান পদপ্রার্থী হিসেবে তিনি সর্বস্তরের জনগণের দোয়া, পরামর্শ ও সক্রিয় সহযোগিতা নিয়ে এগিয়ে চলছেন। একটি দুর্নীতিমুক্ত ও জনবান্ধব ইউনিয়ন পরিষদ প্রতিষ্ঠাই তাঁর স্বপ্ন।'
                  : 'Guided by the motto “Let’s Build Paharpur Union Together,” he steps forward as a Chairman Candidate for 10 No. Paharpur Union, inviting every resident and expatriate supporter to contribute ideas and help build an accountable local council.'}
              </p>
            </div>

            {/* Right Column: Branded Candidate Dossier */}
            <aside className="lg:col-span-5 bg-[#F8FAF8] border border-stone-200 rounded-lg p-6 sm:p-8">
              <div className="flex items-center gap-4 pb-5 border-b border-stone-200">
                <img
                  src={BRAND_LOGO}
                  alt={lang === 'bn' ? 'মোঃ ইসহাক সরকার লোগো' : 'Md Eshaq Sarker Emblem'}
                  className="w-14 h-14 rounded-full object-cover shrink-0 bg-white ring-1 ring-[#04571B]/25"
                />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#141A15]">
                    {lang === 'bn' ? 'সংক্ষিপ্ত পরিচিতি ও তথ্যপঞ্জি' : 'Official Candidate Dossier'}
                  </h3>
                  <p className="text-xs text-[#04571B] font-medium mt-0.5">
                    {lang === 'bn' ? 'চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন' : 'Let’s Build Paharpur Union Together'}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-stone-200/90 mt-2">
                {FACT_SHEET.map((item, idx) => (
                  <div key={idx} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt className="sm:col-span-5 text-xs font-medium text-[#4A554E]">
                      {item.label[lang]}
                    </dt>
                    <dd className="sm:col-span-7 text-sm font-medium text-[#141A15]">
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
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#04571B] hover:text-[#034114] transition-colors"
                >
                  <span>
                    {lang === 'bn' ? 'অফিসিয়াল ফেসবুক পেজ (@mdeshaqsarker.fb)' : 'Official Facebook (@mdeshaqsarker.fb)'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#D61F26]" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Grassroots Journey Chronology */}
      <section id="journey" className="py-16 lg:py-24 border-b border-stone-200 bg-[#F8FAF8]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#04571B] tracking-wide mb-2">
                {lang === 'bn' ? 'অধ্যায় ০২ · সামাজিক ও সাংগঠনিক পথচলা' : 'Chapter 02 · Leadership Journey'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141A15]">
                {lang === 'bn' ? 'জনসেবা, সংগঠন ও পাহাড়পুর গড়ার প্রত্যয়' : 'Service, Organization & Vision for Paharpur'}
              </h2>
            </div>

            <p className="text-sm text-[#4A554E] max-w-md">
              {lang === 'bn'
                ? 'তৃণমূল সমাজসেবা থেকে শুরু করে ১০ নং পাহাড়পুর ইউনিয়নের সার্বিক উন্নয়নের রূপরেখা—প্রতিটি অধ্যায় দেখুন।'
                : 'Explore each chapter of grassroots outreach and community service across Bijoynagar and Paharpur.'}
            </p>
          </div>

          {/* Interactive Chapter Selector Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'bn' ? 'পথচলার অধ্যায়সমূহ' : 'Journey Chapters'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-[#EDF3EE] rounded-lg mb-10"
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
                      ? 'bg-white text-[#141A15] shadow-xs'
                      : 'text-[#4A554E] hover:text-[#141A15] hover:bg-white/60'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs tabular-nums">
                    <span className={isSelected ? 'text-[#D61F26] font-semibold' : 'text-[#6B756E]'}>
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
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A554E] mb-3">
                  <span className="font-semibold text-[#04571B]">{activeChapter.period[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeChapter.location[lang]}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[28px] leading-snug font-semibold text-[#141A15]">
                  {activeChapter.title[lang]}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#4A554E]">
                  {activeChapter.role[lang]}
                </p>

                <p className="mt-5 text-[15.5px] leading-[1.8] text-[#222B24]">
                  {activeChapter.summary[lang]}
                </p>

                <div className="mt-7 pt-6 border-t border-stone-200">
                  <h4 className="text-xs font-semibold text-[#4A554E] mb-3">
                    {lang === 'bn' ? 'উল্লেখযোগ্য দিকসমূহ' : 'Key Highlights'}
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#222B24]">
                    {activeChapter.highlights[lang].map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-serif text-[#04571B] font-semibold tabular-nums shrink-0">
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
                <div
                  className={`flex-1 min-h-[260px] sm:min-h-[340px] lg:min-h-0 overflow-hidden rounded-md border border-stone-200/90 ${
                    activeChapter.isLogo
                      ? 'bg-[#F8FAF8] flex items-center justify-center p-6'
                      : activeChapter.id === 'vision2026'
                      ? 'bg-white flex items-center justify-center p-2'
                      : 'bg-[#EDF3EE]'
                  }`}
                >
                  <ResilientImage
                    src={activeChapter.image}
                    alt={activeChapter.title[lang]}
                    className={
                      activeChapter.isLogo
                        ? 'w-full max-w-[300px] aspect-square object-contain'
                        : activeChapter.id === 'vision2026'
                        ? 'w-full h-auto object-contain'
                        : 'w-full h-full object-cover'
                    }
                    fallbackTitle={activeChapter.title[lang]}
                  />
                </div>
                <figcaption className="mt-3 text-xs font-serif italic text-[#4A554E]">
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
