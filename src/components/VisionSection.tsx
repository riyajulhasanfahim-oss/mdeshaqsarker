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
    { id: 'all', label: { bn: 'সব অঙ্গীকার', en: 'All Priorities' } },
    { id: 'infrastructure', label: { bn: 'অবকাঠামো ও পরিবেশ', en: 'Infrastructure' } },
    { id: 'youth', label: { bn: 'যুব ও কর্মসংস্থান', en: 'Youth & Jobs' } },
    { id: 'safety', label: { bn: 'নাগরিক নিরাপত্তা', en: 'Civic Safety' } },
    { id: 'heritage', label: { bn: 'ঐতিহ্য ও সংস্কৃতি', en: 'Heritage' } },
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
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              {lang === 'bn'
                ? 'অধ্যায় ০৩ · উন্নয়ন অঙ্গীকার ও নাগরিক রূপরেখা'
                : 'Chapter 03 · Civic Vision & Action Plan'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B]">
              {lang === 'bn'
                ? 'বাসযোগ্য পুরান ঢাকা ও নিরাপদ মহানগর দক্ষিণের ৬ দফা অঙ্গীকার'
                : 'Six Core Commitments for Old Dhaka & South Metropolitan'}
            </h2>
          </div>

          <div
            role="group"
            aria-label={lang === 'bn' ? 'খাত অনুযায়ী ফিল্টার' : 'Filter by category'}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-lg"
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
                      ? 'bg-white text-[#18181B] shadow-xs'
                      : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {option.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Manifesto Editorial Grid — Whitespace & Hairline Rules (Zero Pill Sandwiches) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between pt-6 border-t border-stone-200"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#57534E] mb-3">
                  <span className="font-serif text-sm font-semibold text-[#14532D] tabular-nums">
                    {item.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.categoryLabel[lang]}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold leading-snug text-[#18181B]">
                  {item.title[lang]}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.75] text-[#44403C]">
                  {item.description[lang]}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 text-xs text-[#57534E] flex flex-col gap-1">
                <span className="font-medium text-[#18181B]">{item.targetAreas[lang]}</span>
                <span>{item.metric[lang]}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Neighborhood & Ward Priority Directory (Dhaka-7 & South Dhaka) */}
        <div className="mt-16 pt-12 border-t border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#14532D] mb-2">
                {lang === 'bn' ? 'এলাকাভিত্তিক অগ্রাধিকার মানচিত্র' : 'Neighborhood Priority Index'}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#18181B]">
                {lang === 'bn'
                  ? 'ঢাকা-৭ ও ঢাকা মহানগর দক্ষিণের ওয়ার্ডভিত্তিক পরিকল্পনা'
                  : 'Localized Agenda Across Old Dhaka & South Wards'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {lang === 'bn'
                  ? 'প্রতিটি এলাকার নিজস্ব নাগরিক সমস্যা ও চাহিদা অনুযায়ী সুনির্দিষ্ট উদ্যোগ দেখতে এলাকা নির্বাচন করুন।'
                  : 'Select a neighborhood to view its corresponding DSCC ward coverage and priority civic initiatives.'}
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
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#F9F7F3] text-[#18181B] border-stone-200 hover:bg-[#EFECE6]'
                      }`}
                    >
                      <span className="font-medium text-sm whitespace-nowrap shrink-0">
                        {area.name[lang]}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          active ? 'text-white/80' : 'text-[#57534E]'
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
              className="lg:col-span-8 bg-[#F9F7F3] border border-stone-200 rounded-lg p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] pb-4 border-b border-stone-200">
                <span className="font-semibold text-[#14532D]">{activeArea.name[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeArea.wards[lang]}</span>
              </div>

              <h4 className="mt-5 font-serif text-2xl sm:text-[26px] font-semibold text-[#18181B]">
                {activeArea.focusTitle[lang]}
              </h4>

              <ul className="mt-6 divide-y divide-stone-200/90">
                {activeArea.priorities[lang].map((priority, idx) => (
                  <li key={idx} className="py-4 first:pt-2 last:pb-0 flex items-start gap-4">
                    <span className="font-serif text-base font-semibold text-[#14532D] tabular-nums shrink-0">
                      {lang === 'bn' ? `০${idx + 1}` : `0${idx + 1}`}
                    </span>
                    <p className="text-[15.5px] leading-relaxed text-[#27272A]">{priority}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-[#57534E]">
                <span>
                  {lang === 'bn'
                    ? 'আপনার ওয়ার্ডের সুনির্দিষ্ট কোনো সমস্যা জানাতে নিচে নাগরিক বার্তা পাঠান।'
                    : 'Have a neighborhood concern in this ward? Submit it through the Citizen Desk below.'}
                </span>
                <a
                  href="#connect"
                  className="font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === 'bn' ? 'সমস্যা জানান →' : 'Report an issue →'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
