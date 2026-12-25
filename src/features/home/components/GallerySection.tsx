import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import type { GalleryCategory, GalleryPhoto } from '@/types/business';

type GalleryTab = 'highlights' | GalleryCategory;

const tabs: { id: GalleryTab; label: string }[] = [
  { id: 'highlights', label: 'Highlights' },
  { id: 'food', label: 'Food' },
  { id: 'interior', label: 'Interior' },
];

export function GallerySection() {
  const { gallery, brandName } = businessConfig;
  const [activeTab, setActiveTab] = useState<GalleryTab>('highlights');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos: GalleryPhoto[] =
    activeTab === 'highlights'
      ? gallery.filter((photo) => photo.featured)
      : gallery.filter((photo) => photo.category === activeTab);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const handleTabChange = (tab: GalleryTab) => {
    setActiveTab(tab);
    setActiveIndex(null);
  };

  return (
    <section
      id="gallery"
      className="relative border-t border-white/[0.06] bg-obsidian py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-card px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>{brandName} Gallery</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
            Crafted in <em className="italic text-ember">Wood Fire</em>
          </h2>

          {/* Filterable gallery tabs */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="mt-7 inline-flex items-center gap-1 rounded-full border border-white/10 bg-obsidian-card p-1"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(tab.id)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-ember text-white shadow-[0_4px_14px_rgba(229,101,46,0.35)]'
                      : 'text-stone-muted hover:text-ivory'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portrait-friendly 4:5 card grid so food & interior shots stay uncropped */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${photo.caption}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-obsidian-card text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-ember/60 focus:outline-none focus:ring-2 focus:ring-gold/70"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading={activeTab === 'highlights' && index < 3 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0a08]/90 via-[#0d0a08]/12 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0d0a08]/65 text-gold opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
                aria-hidden="true"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                  {photo.subtitle}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-ivory">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {/* Lightbox modal with prev/next navigation */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090605]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-obsidian text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {visiblePhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length);
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/80 text-ivory transition-colors hover:border-gold hover:text-gold sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % visiblePhotos.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian/80 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-4xl flex-col items-center"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[78vh] w-auto rounded-2xl border border-white/15 object-contain shadow-2xl"
            />
            <figcaption className="mt-5 text-center">
              <p className="font-display text-2xl font-bold text-ivory">{activePhoto.caption}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-gold">
                {activePhoto.subtitle} &nbsp;·&nbsp; {activeIndex + 1} / {visiblePhotos.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
