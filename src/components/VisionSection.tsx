import { useState } from 'react';
import {
  AREA_WARD_PROFILES,
  Language,
  MANIFESTO_ITEMS,
  ManifestoItem,
} from '../data/profileData';

interface VisionSectionProps {
  lang: Language;
}

type CategoryFilter = 'all' | ManifestoItem['category'];

export function VisionSection({ lang }: VisionSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedAreaId, setSelectedAreaId] = useState(AREA_WARD_PROFILES[0].id);

  const filterOptions: { id: CategoryFilter; label: { bn: string; en: string } }[] = [
    { id: 'all', label: { bn: 'সব অঙ্গীকার', en: 'All Pledges' } },
    { id: 'safety', label: { bn: 'মাদকমুক্ত সমাজ', en: 'Drug-Free Safety' } },
    { id: 'infrastructure', label: { bn: 'রাস্তাঘাট ও বাজার', en: 'Roads & Markets' } },
    { id: 'governance', label: { bn: 'স্বচ্ছ পরিষদ', en: 'Governance' } },
    { id: 'youth', label: { bn: 'যুব ও শিক্ষা', en: 'Youth & Education' } },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? MANIFESTO_ITEMS
      : MANIFESTO_ITEMS.filter((item) => item.category === selectedCategory);

  const activeArea =
    AREA_WARD_PROFILES.find((area) => area.id === selectedAreaId) || AREA_WARD_PROFILES[0];

  return (
    <section id="vision" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header & Interactive Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-semibold text-[#04571B] tracking-wide mb-2">
              {lang === 'bn'
                ? 'অধ্যায় ০৩ · চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন'
                : 'Chapter 03 · Paharpur Union Action Plan'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141A15]">
              {lang === 'bn'
                ? 'আধুনিক ও ইনসাফভিত্তিক পাহাড়পুর গড়ার ৬ দফা অঙ্গীকার'
                : 'Six Core Commitments for a Model 10 No. Paharpur Union'}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === 'bn' ? 'খাত অনুযায়ী ফিল্টার' : 'Filter by category'}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EDF3EE] rounded-lg"
          >
            {filterOptions.map((option) => {
              const isActive = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedCategory(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#04571B] shadow-xs'
                      : 'text-[#4A554E] hover:text-[#141A15]'
                  }`}
                >
                  {option.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Manifesto Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between pt-6 border-t border-stone-200"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#4A554E] mb-3">
                  <span className="font-serif text-sm font-bold text-[#D61F26] tabular-nums">
                    {item.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#04571B]">{item.categoryLabel[lang]}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold leading-snug text-[#141A15]">
                  {item.title[lang]}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.75] text-[#37413B]">
                  {item.description[lang]}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 text-xs text-[#4A554E] flex flex-col gap-1">
                <span className="font-medium text-[#141A15]">{item.targetAreas[lang]}</span>
                <span>{item.metric[lang]}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Village & Zone Priority Directory for 10 No. Paharpur Union */}
        <div className="mt-16 pt-12 border-t border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#04571B] mb-2">
                {lang === 'bn' ? '৪১টি গ্রাম ও ৯টি ওয়ার্ডের উন্নয়ন রূপরেখা' : '41-Village Localized Priority Index'}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#141A15]">
                {lang === 'bn'
                  ? '১০ নং পাহাড়পুর ইউনিয়নের অঞ্চলভিত্তিক পরিকল্পনা'
                  : 'Zone-by-Zone Agenda Across Paharpur Union'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A554E]">
                {lang === 'bn'
                  ? 'আপনার গ্রাম বা অঞ্চলের রাস্তাঘাট, হাট-বাজার ও নাগরিক সেবার সুনির্দিষ্ট অগ্রাধিকার দেখতে অঞ্চল নির্বাচন করুন।'
                  : 'Select a village cluster across Paharpur Union to explore localized road, market, and civic priorities.'}
              </p>

              <div className="mt-6 flex flex-col gap-1.5" role="tablist">
                {AREA_WARD_PROFILES.map((area) => {
                  const active = area.id === activeArea.id;
                  return (
                    <button
                      key={area.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedAreaId(area.id)}
                      className={`w-full text-left px-4 py-3 rounded-md border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        active
                          ? 'bg-[#04571B] text-white border-[#04571B]'
                          : 'bg-[#F8FAF8] text-[#141A15] border-stone-200 hover:bg-[#EDF3EE]'
                      }`}
                    >
                      <span className="font-medium text-sm whitespace-nowrap shrink-0">
                        {area.name[lang]}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          active ? 'text-white/85' : 'text-[#4A554E]'
                        }`}
                      >
                        {area.wards[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              className="lg:col-span-7 bg-[#F8FAF8] border border-stone-200 rounded-lg p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A554E] pb-4 border-b border-stone-200">
                <span className="font-semibold text-[#04571B]">{activeArea.name[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArea.wards[lang]}</span>
              </div>

              <h4 className="mt-5 font-serif text-2xl sm:text-[26px] font-semibold text-[#141A15]">
                {activeArea.focusTitle[lang]}
              </h4>

              <ul className="mt-6 divide-y divide-stone-200/90">
                {activeArea.priorities[lang].map((priority, idx) => (
                  <li key={idx} className="py-4 first:pt-2 last:pb-0 flex items-start gap-4">
                    <span className="font-serif text-base font-bold text-[#D61F26] tabular-nums shrink-0">
                      {lang === 'bn' ? `০${idx + 1}` : `0${idx + 1}`}
                    </span>
                    <p className="text-[15.5px] leading-relaxed text-[#222B24]">{priority}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4A554E]">
                <span>
                  {lang === 'bn'
                    ? 'আপনার গ্রামের রাস্তা, কালভার্ট বা যেকোনো সমস্যা সরাসরি জানাতে নিচে বার্তা পাঠান।'
                    : 'Have a specific concern in your village or ward? Share it directly via the Citizen Desk below.'}
                </span>
                <a
                  href="#connect"
                  className="font-semibold text-[#04571B] hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'মতামত জানান →' : 'Submit concern →'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
