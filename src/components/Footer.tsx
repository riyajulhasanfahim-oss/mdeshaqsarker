import { ArrowUpRight } from 'lucide-react';
import { Language, OFFICIAL_LINKS } from '../data/profileData';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Footer({ lang, onToggleLang }: FooterProps) {
  return (
    <footer className="bg-[#18181B] text-[#EFECE6] py-14 border-t border-stone-800">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-stone-800">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-serif text-xl font-semibold text-white tracking-tight"
            >
              {lang === 'bn' ? 'মোহাম্মদ ইসহাক সরকার' : 'Mohammad Ishaq Sarker'}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 max-w-md">
              {lang === 'bn'
                ? 'আহ্বায়ক, ঢাকা মহানগর দক্ষিণ — জাতীয় নাগরিক পার্টি (এনসিপি)। পুরান ঢাকা ও ঢাকা মহানগর দক্ষিণের মানুষের অধিকার, নিরাপত্তা ও নাগরিক মর্যাদা প্রতিষ্ঠায় অঙ্গীকারবদ্ধ।'
                : 'Convener, Dhaka Metropolitan South — National Citizen Party (NCP). Dedicated to accountable civic governance across Old Dhaka and Metropolitan South.'}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-stone-400 mb-3">
              {lang === 'bn' ? 'দ্রুত লিঙ্ক' : 'Sections'}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-stone-300">
              <li>
                <a href="#biography" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'পরিচিতি' : 'Biography'}
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'রাজনৈতিক পথচলা' : 'Political Journey'}
                </a>
              </li>
              <li>
                <a href="#vision" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'উন্নয়ন অঙ্গীকার' : 'Civic Vision'}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'ছবিঘর' : 'Photo Gallery'}
                </a>
              </li>
              <li>
                <a href="#press" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'সংবাদ আর্কাইভ' : 'Press Archive'}
                </a>
              </li>
              <li>
                <a href="#connect" className="hover:text-white transition-colors">
                  {lang === 'bn' ? 'নাগরিক সংযোগ' : 'Citizen Desk'}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-stone-400 mb-3">
              {lang === 'bn' ? 'অফিসিয়াল মাধ্যম' : 'Official Channels'}
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-300">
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
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>ishaqsarker.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            {lang === 'bn'
              ? '© ২০২৬ মোহাম্মদ ইসহাক সরকার · পুরান ঢাকা ও ঢাকা মহানগর দক্ষিণ'
              : '© 2026 Mohammad Ishaq Sarker · Old Dhaka & Dhaka Metropolitan South'}
          </p>

          <button
            type="button"
            onClick={onToggleLang}
            className="text-stone-300 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            {lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
          </button>
        </div>
      </div>
    </footer>
  );
}
