import { ArrowUpRight } from 'lucide-react';
import { BRAND_LOGO, Language, OFFICIAL_LINKS } from '../data/profileData';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Footer({ lang, onToggleLang }: FooterProps) {
  return (
    <footer className="bg-[#032D10] text-[#E9F1EB] py-14 border-t-2 border-[#D61F26]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3.5 group">
              <img
                src={BRAND_LOGO}
                alt={lang === 'bn' ? 'মোঃ ইসহাক সরকার লোগো' : 'Md Eshaq Sarker Official Logo'}
                className="w-12 h-12 rounded-full object-cover shrink-0 bg-white ring-2 ring-white/25"
              />
              <div>
                <span className="block font-serif text-xl font-semibold text-white tracking-tight group-hover:text-emerald-200 transition-colors">
                  {lang === 'bn' ? 'মোঃ ইসহাক সরকার' : 'Md Eshaq Sarker'}
                </span>
                <span className="block text-xs text-emerald-200/90 mt-0.5">
                  {lang === 'bn'
                    ? 'চলো একসাথে গড়ি পাহাড়পুর ইউনিয়ন'
                    : 'Let’s Build Paharpur Union Together'}
                </span>
              </div>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/75 max-w-md">
              {lang === 'bn'
                ? '১০ নং পাহাড়পুর ইউনিয়ন চেয়ারম্যান পদপ্রার্থী — বিজয়নগর উপজেলা, ব্রাহ্মণবাড়িয়া। মাদকমুক্ত, স্বচ্ছ ও ইনসাফভিত্তিক আদর্শ পাহাড়পুর ইউনিয়ন বিনির্মাণে সবার দোয়া ও সহযোগিতা কাম্য।'
                : 'Chairman Candidate, 10 No. Paharpur Union — Bijoynagar Upazila, Brahmanbaria. Dedicated to a drug-free, transparent, and just union council for all 41 villages.'}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-emerald-200/80 mb-3">
              {lang === 'bn' ? 'দ্রুত লিঙ্ক' : 'Sections'}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-emerald-50/85">
              <li>
                <a href="#biography" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'পরিচিতি' : 'Biography'}
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'পথচলা' : 'Journey'}
                </a>
              </li>
              <li>
                <a href="#vision" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'উন্নয়ন অঙ্গীকার' : 'Vision'}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'ছবিঘর' : 'Gallery'}
                </a>
              </li>
              <li>
                <a href="#press" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'সংবাদ আর্কাইভ' : 'Press'}
                </a>
              </li>
              <li>
                <a href="#connect" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'নাগরিক সংযোগ' : 'Connect'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-emerald-200/80 mb-3">
              {lang === 'bn' ? 'অফিসিয়াল মাধ্যম' : 'Official Channels'}
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-50/85">
              <li>
                <a
                  href={OFFICIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Facebook ({OFFICIAL_LINKS.facebookHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.unionPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>
                    {lang === 'bn' ? 'পাহাড়পুর ইউনিয়ন তথ্য বাতায়ন' : 'Paharpur Union Portal'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-emerald-100/70">
          <p>
            {lang === 'bn'
              ? '© ২০২৬ মোঃ ইসহাক সরকার · ১০ নং পাহাড়পুর ইউনিয়ন, বিজয়নগর, ব্রাহ্মণবাড়িয়া'
              : '© 2026 Md Eshaq Sarker · 10 No. Paharpur Union, Bijoynagar, Brahmanbaria'}
          </p>

          <button
            type="button"
            onClick={onToggleLang}
            className="text-emerald-100 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            {lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
          </button>
        </div>
      </div>
    </footer>
  );
}
