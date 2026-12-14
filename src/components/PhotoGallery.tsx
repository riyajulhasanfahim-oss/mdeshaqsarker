import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto, Language } from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface PhotoGalleryProps {
  lang: Language;
}

type GalleryFilter = 'all' | GalleryPhoto['category'];

export function PhotoGallery({ lang }: PhotoGalleryProps) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filterTabs: { id: GalleryFilter; label: { bn: string; en: string } }[] = [
    { id: 'all', label: { bn: 'সব ছবি', en: 'All Photos' } },
    { id: 'branding', label: { bn: 'ব্র্যান্ডিং', en: 'Branding' } },
    { id: 'outreach', label: { bn: 'গণসংযোগ', en: 'Outreach' } },
    { id: 'assembly', label: { bn: 'সমাবেশ', en: 'Gatherings' } },
    { id: 'welfare', label: { bn: 'সমাজসেবা', en: 'Welfare' } },
  ];

  const visiblePhotos =
    filter === 'all' ? photos : photos.filter((photo) => photo.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const handleUploadPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const nextNum = photos.length + 1;
      const paddedBn = nextNum < 10 ? `০${nextNum}` : `${nextNum}`;
      const paddedEn = nextNum < 10 ? `0${nextNum}` : `${nextNum}`;
      const newPhoto: GalleryPhoto = {
        id: `custom-${Date.now()}`,
        figureNumber: { bn: `চিত্র ${paddedBn}`, en: `Fig. ${paddedEn}` },
        category: 'outreach',
        categoryLabel: { bn: 'সংযুক্ত ছবি', en: 'Added Photo' },
        title: {
          bn: file.name.replace(/\.[^/.]+$/, ''),
          en: file.name.replace(/\.[^/.]+$/, ''),
        },
        location: { bn: '১০ নং পাহাড়পুর ইউনিয়ন', en: '10 No. Paharpur Union' },
        date: { bn: '২০২৬', en: '2026' },
        caption: {
          bn: 'অফিসিয়াল গ্যালারিতে সরাসরি সংযুক্ত আলোকচিত্র।',
          en: 'Photograph added directly to the official campaign gallery.',
        },
        src: reader.result,
        aspect: 'standard',
      };
      setPhotos((prev) => [newPhoto, ...prev]);
      setFilter('all');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const activeLightboxPhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 lg:py-24 border-b border-stone-200 bg-[#F8FAF8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-semibold text-[#04571B] tracking-wide mb-2">
              {lang === 'bn' ? 'অধ্যায় ০৪ · আলোকচিত্র ও প্রচার আর্কাইভ' : 'Chapter 04 · Campaign Photo Archive'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141A15]">
              {lang === 'bn' ? 'ছবিঘর ও পাহাড়পুরের মাঠের খণ্ডচিত্র' : 'Moments from Paharpur Union Outreach'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label={lang === 'bn' ? 'ছবিঘর ফিল্টার' : 'Gallery filter'}
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EDF3EE] rounded-lg"
            >
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 text-xs sm:text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#04571B] shadow-xs'
                        : 'text-[#4A554E] hover:text-[#141A15]'
                    }`}
                  >
                    {tab.label[lang]}
                  </button>
                );
              })}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUploadPhoto}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#141A15] bg-white border border-stone-300 hover:border-[#04571B] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#04571B]" />
              <span>{lang === 'bn' ? 'ছবি যোগ করুন' : 'Add Photo'}</span>
            </button>
          </div>
        </div>

        {/* Curated Editorial Photo Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {visiblePhotos.map((photo, index) => {
            const colSpanClass =
              photo.aspect === 'wide'
                ? 'lg:col-span-12'
                : photo.aspect === 'square'
                ? 'lg:col-span-5'
                : 'lg:col-span-7';
            const heightClass =
              photo.aspect === 'wide' ? 'aspect-[2/1]' : 'aspect-[4/3]';
            const isBrandEmblem = photo.aspect === 'square';
            const isCampaignBanner = photo.id === 'g-banner';

            return (
              <figure key={photo.id} className={`${colSpanClass} group flex flex-col`}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`relative w-full ${heightClass} overflow-hidden rounded-lg border border-stone-200 text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#04571B] ${
                    isBrandEmblem
                      ? 'bg-white p-6 flex items-center justify-center'
                      : isCampaignBanner
                      ? 'bg-white flex items-center justify-center'
                      : 'bg-[#EDF3EE]'
                  }`}
                  aria-label={`${photo.title[lang]} — ${lang === 'bn' ? 'বড় করে দেখুন' : 'View larger'}`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.title[lang]}
                    className={
                      isBrandEmblem
                        ? 'h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]'
                        : isCampaignBanner
                        ? 'w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.01]'
                        : 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                    }
                    fallbackTitle={photo.title[lang]}
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#04571B]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>

                <figcaption className="mt-3.5 flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A554E]">
                    <span className="font-serif italic text-[#D61F26] font-semibold">
                      {photo.figureNumber[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#04571B]">{photo.categoryLabel[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.location[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{photo.date[lang]}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#141A15]">
                    {photo.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A554E]">
                    {photo.caption[lang]}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox Modal */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title[lang]}
          className="fixed inset-0 z-50 bg-[#071A0D]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#F8FAF8] rounded-lg overflow-hidden border border-stone-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-stone-200 bg-white">
              <div className="flex items-center gap-2 text-xs text-[#4A554E] truncate">
                <span className="font-serif font-semibold text-[#04571B]">
                  {activeLightboxPhoto.figureNumber[lang]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activeLightboxPhoto.location[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums shrink-0">
                  {lightboxIndex + 1} / {visiblePhotos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close viewer'}
                className="inline-flex items-center justify-center w-9 h-9 text-[#141A15] hover:bg-[#EDF3EE] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className={`relative flex items-center justify-center max-h-[65vh] overflow-hidden ${
                activeLightboxPhoto.aspect === 'square' ? 'bg-white p-8' : 'bg-[#0C1C11]'
              }`}
            >
              <ResilientImage
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title[lang]}
                className="max-h-[60vh] w-auto object-contain"
                fallbackTitle={activeLightboxPhoto.title[lang]}
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label={lang === 'bn' ? 'পূর্ববর্তী ছবি' : 'Previous photo'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#04571B]/85 hover:bg-[#04571B] text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                    }
                    aria-label={lang === 'bn' ? 'পরবর্তী ছবি' : 'Next photo'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#04571B]/85 hover:bg-[#04571B] text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-stone-200">
              <h3 className="font-serif text-xl font-semibold text-[#141A15]">
                {activeLightboxPhoto.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A554E]">
                {activeLightboxPhoto.caption[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
