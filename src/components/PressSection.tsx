import { useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import {
  Language,
  OFFICIAL_LINKS,
  PRESS_ARTICLES,
  PressArticle,
} from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface PressSectionProps {
  lang: Language;
}

export function PressSection({ lang }: PressSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<PressArticle | null>(null);
  const [copiedFb, setCopiedFb] = useState(false);

  const leadArticle = PRESS_ARTICLES.find((a) => a.tier === 'lead')!;
  const secondaryFeatures = PRESS_ARTICLES.filter((a) => a.tier === 'feature');
  const briefArticles = PRESS_ARTICLES.filter((a) => a.tier === 'brief');

  const handleCopyFacebook = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_LINKS.facebook);
      setCopiedFb(true);
      setTimeout(() => setCopiedFb(false), 2500);
    } catch {
      setCopiedFb(false);
    }
  };

  return (
    <section id="press" className="py-16 lg:py-24 border-b border-stone-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-stone-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              {lang === 'bn' ? 'অধ্যায় ০৫ · সংবাদপত্র ও ফেসবুক আর্কাইভ' : 'Chapter 05 · Press & Official Updates'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#18181B]">
              {lang === 'bn'
                ? 'জাতীয় গণমাধ্যমে উল্লেখযোগ্য প্রতিবেদন ও বক্তব্য'
                : 'Featured Media Coverage & Public Statements'}
            </h2>
          </div>

          <a
            href={OFFICIAL_LINKS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{lang === 'bn' ? 'সব আপডেট ফেসবুকে দেখুন' : 'Follow live updates on Facebook'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Tier 1: Lead Story (Dominant Editorial Salience) */}
        <article className="mt-10 pb-10 border-b border-stone-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] overflow-hidden rounded-lg bg-[#EFECE6] border border-stone-200">
              {leadArticle.image && (
                <ResilientImage
                  src={leadArticle.image}
                  alt={leadArticle.title[lang]}
                  className="w-full h-full object-cover"
                  fallbackTitle={leadArticle.title[lang]}
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
                <span className="font-semibold text-[#14532D]">{leadArticle.source[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{leadArticle.date[lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readTime[lang]}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-[30px] leading-snug font-semibold text-[#18181B]">
                {leadArticle.title[lang]}
              </h3>

              <p className="mt-4 text-[15.5px] leading-[1.8] text-[#44403C]">
                {leadArticle.deck[lang]}
              </p>

              {leadArticle.quote && (
                <p className="mt-5 py-4 border-y border-stone-200 font-serif italic text-base text-[#27272A]">
                  {leadArticle.quote[lang]}
                </p>
              )}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSelectedArticle(leadArticle)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#0F3F22] cursor-pointer"
              >
                <span>{lang === 'bn' ? 'বিস্তারিত প্রতিবেদন পড়ুন' : 'Read full summary'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>

        {/* Tier 2: Secondary Features + Official Facebook Desk */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {secondaryFeatures.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between pb-6 border-b border-stone-200"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-2.5">
                    <span className="font-medium text-[#18181B]">{article.source[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date[lang]}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold leading-snug text-[#18181B]">
                    {article.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                    {article.deck[lang]}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="text-sm font-medium text-[#14532D] hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? 'সংক্ষিপ্তসার পড়ুন →' : 'Read summary →'}
                  </button>
                </div>
              </article>
            ))}

            {/* Tier 3: Compact Archive Row */}
            {briefArticles.map((article) => (
              <article
                key={article.id}
                className="sm:col-span-2 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-1">
                    <span className="font-medium text-[#18181B]">{article.source[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime[lang]}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#18181B]">
                    {article.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="text-sm font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                >
                  {lang === 'bn' ? 'বিস্তারিত →' : 'Details →'}
                </button>
              </article>
            ))}
          </div>

          {/* Official Facebook Channel Card */}
          <aside className="lg:col-span-4 bg-[#F9F7F3] border border-stone-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#14532D] mb-2">
                {lang === 'bn' ? 'অফিসিয়াল সোশ্যাল চ্যানেল' : 'Official Social Channel'}
              </p>
              <h3 className="font-serif text-xl font-semibold text-[#18181B]">
                {lang === 'bn' ? 'ফেসবুক পেজে সরাসরি যুক্ত থাকুন' : 'Follow Official Facebook Page'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {lang === 'bn'
                  ? 'দৈনন্দিন গণসংযোগ, ঢাকা মহানগর দক্ষিণের সাংগঠনিক কর্মসূচি, লাইভ বক্তব্য এবং নাগরিক ঘোষণাগুলো সরাসরি পেতে অফিসিয়াল ফেসবুক পেজটি অনুসরণ করুন।'
                  : 'Stay connected with daily grassroots visits, Dhaka Metropolitan South announcements, live speeches, and community initiatives directly on Facebook.'}
              </p>

              <div className="mt-5 pt-4 border-t border-stone-200 text-xs text-[#57534E] space-y-1">
                <div className="font-medium text-[#18181B]">Md Eshaq Sarker</div>
                <div className="break-all">facebook.com/mdeshaqsarker.fb</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={OFFICIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#0F3F22] rounded-md transition-colors"
              >
                <span>{lang === 'bn' ? 'ফেসবুক পেজ খুলুন' : 'Open Facebook Page'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyFacebook}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-stone-300 hover:border-[#18181B] rounded-md transition-colors cursor-pointer"
              >
                {copiedFb ? (
                  <>
                    <Check className="w-4 h-4 text-[#14532D]" />
                    <span>{lang === 'bn' ? 'লিঙ্ক কপি হয়েছে' : 'Link Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#57534E]" />
                    <span>{lang === 'bn' ? 'ফেসবুক লিঙ্ক কপি করুন' : 'Copy Facebook Link'}</span>
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title[lang]}
          className="fixed inset-0 z-50 bg-[#18181B]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-lg border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#57534E]">
                <span className="font-semibold text-[#14532D]">
                  {selectedArticle.source[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedArticle.date[lang]}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close article'}
                className="inline-flex items-center justify-center w-9 h-9 text-[#18181B] hover:bg-[#EFECE6] rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl sm:text-[28px] leading-snug font-semibold text-[#18181B]">
                {selectedArticle.title[lang]}
              </h3>

              {selectedArticle.quote && (
                <blockquote className="my-6 py-4 border-y border-stone-200 font-serif italic text-lg text-[#27272A]">
                  {selectedArticle.quote[lang]}
                </blockquote>
              )}

              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.85] text-[#27272A]">
                {selectedArticle.fullText[lang].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-stone-200 flex items-center justify-between gap-4">
                <a
                  href={OFFICIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline"
                >
                  <span>{lang === 'bn' ? 'অফিসিয়াল ফেসবুকে আলোচনা দেখুন' : 'View updates on Facebook'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-4 py-2 text-sm font-medium text-[#18181B] bg-[#EFECE6] hover:bg-stone-200 rounded-md cursor-pointer"
                >
                  {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
