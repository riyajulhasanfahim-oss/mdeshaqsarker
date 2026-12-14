import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO, Language } from '../data/profileData';

interface NavbarProps {
  lang: Language;
  activeSection: string;
}

export function Navbar({ lang, activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'biography', label: lang === 'bn' ? 'পরিচিতি' : 'Biography' },
    { id: 'journey', label: lang === 'bn' ? 'পথচলা' : 'Journey' },
    { id: 'vision', label: lang === 'bn' ? 'অঙ্গীকার' : 'Vision' },
    { id: 'gallery', label: lang === 'bn' ? 'ছবিঘর' : 'Gallery' },
    { id: 'press', label: lang === 'bn' ? 'সংবাদ' : 'Press' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAF8]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official Circular Logo + Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#141A15] hover:text-[#04571B] transition-colors whitespace-nowrap shrink-0"
        >
          <img
            src={BRAND_LOGO}
            alt={lang === 'bn' ? 'মোঃ ইসহাক সরকার অফিসিয়াল লোগো' : 'Md Eshaq Sarker Official Logo'}
            className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-[#04571B]/25 bg-white"
          />
          <span>{lang === 'bn' ? 'মোঃ ইসহাক সরকার' : 'Md Eshaq Sarker'}</span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Text Nav Links */}
        <nav
          aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary Navigation'}
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#4A554E]"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#04571B] border-[#D61F26]'
                    : 'border-transparent hover:text-[#141A15] hover:border-stone-400'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#connect"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#04571B] hover:bg-[#034114] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'bn' ? 'যোগাযোগ করুন' : 'Connect'}
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141A15] hover:bg-[#EDF3EE] rounded-md transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#F8FAF8] px-5 py-4">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleLinkClick}
                className="py-2.5 px-2 text-base font-medium text-[#141A15] hover:bg-[#EDF3EE] rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#connect"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#04571B] hover:bg-[#034114] rounded-md transition-colors"
            >
              {lang === 'bn' ? 'যোগাযোগ করুন' : 'Connect'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
