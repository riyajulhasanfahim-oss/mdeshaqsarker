import { useEffect, useState } from 'react';
import { BiographyTimeline } from './components/BiographyTimeline';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhotoGallery } from './components/PhotoGallery';
import { PressSection } from './components/PressSection';
import { VisionSection } from './components/VisionSection';
import { Language } from './data/profileData';

const SECTION_IDS = ['biography', 'journey', 'vision', 'gallery', 'press', 'connect'];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('eshaq_sarker_lang');
      return saved === 'en' ? 'en' : 'bn';
    } catch {
      return 'bn';
    }
  });

  const [activeSection, setActiveSection] = useState('biography');

  const handleToggleLang = () => {
    setLang((prev) => {
      const next = prev === 'bn' ? 'en' : 'bn';
      try {
        localStorage.setItem('eshaq_sarker_lang', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF8] text-[#141A15]">
      <Navbar lang={lang} activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection lang={lang} onToggleLang={handleToggleLang} />
        <BiographyTimeline lang={lang} />
        <VisionSection lang={lang} />
        <PhotoGallery lang={lang} />
        <PressSection lang={lang} />
        <ConnectSection lang={lang} />
      </main>

      <Footer lang={lang} onToggleLang={handleToggleLang} />
    </div>
  );
}
